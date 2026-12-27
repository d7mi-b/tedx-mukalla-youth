"use client";

import { useEffect, useRef, useState } from "react";
import { saveFramedImage } from "../lib/save-framed-image";
import {
  CANVAS_SIZE,
  FRAME_SRC,
  INITIAL_VIEW,
  getFittedImage,
  loadImage,
  renderFramedCanvas,
  type ViewState,
} from "../lib/canvas";

export type ImageFramerError = "invalidFile" | "loadError" | "frameError" | "fileTooLarge" | "downloadError" | null;

export type ImageFramerOptions = { canvasSize?: number; frameSrc?: string; clipPath?: string; maxFileBytes?: number; acceptedTypes?: string[]; onImageLoaded?: () => void; downloadWithoutClip?: boolean; downloadFrameSrc?: string };

export function useImageFramer(downloadFilename: string, options: ImageFramerOptions = {}) {
  const { canvasSize = CANVAS_SIZE, frameSrc = FRAME_SRC, clipPath, maxFileBytes, acceptedTypes, onImageLoaded, downloadWithoutClip = false, downloadFrameSrc = frameSrc } = options;
  const [hasImage, setHasImage] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const [view, setView] = useState<ViewState>(INITIAL_VIEW);
  const [error, setError] = useState<ImageFramerError>(null);
  const [imageVersion, setImageVersion] = useState(0);
  const [prepared, setPrepared] = useState<{ blob: Blob; view: ViewState; imageVersion: number } | null>(null);
  const downloadReady = hasImage && prepared?.view === view && prepared.imageVersion === imageVersion;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const baseImgRef = useRef<HTMLImageElement | null>(null);
  const frameImgRef = useRef<HTMLImageElement | null>(null);
  const exportFrameImgRef = useRef<HTMLImageElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const panStartRef = useRef<{
    clientX: number;
    clientY: number;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    let active = true;

    const previewFrame = loadImage(frameSrc);
    const downloadFrame = downloadFrameSrc === frameSrc ? previewFrame : loadImage(downloadFrameSrc);
    Promise.all([previewFrame, downloadFrame])
      .then(([frame, exportFrame]) => {
        if (!active) return;
        frameImgRef.current = frame;
        exportFrameImgRef.current = exportFrame;
        setFrameReady(true);
      })
      .catch(() => {
        if (active) setError("frameError");
      });

    return () => {
      active = false;
    };
  }, [frameSrc, downloadFrameSrc]);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if ((!hasImage && !frameReady) || !canvasRef.current) return;
    renderFramedCanvas(
      canvasRef.current,
      baseImgRef.current,
      frameImgRef.current,
      view,
      canvasSize,
      clipPath
    );
  }, [hasImage, frameReady, imageVersion, view, canvasSize, clipPath]);

  // Encode before the download tap so Safari's native share keeps user activation.
  useEffect(() => {
    const image = baseImgRef.current;
    const frame = exportFrameImgRef.current;
    if (!hasImage || !frameReady || !image || !frame) return;
    let active = true;
    const timer = window.setTimeout(() => {
      const canvas = document.createElement("canvas");
      canvas.width = canvasSize;
      canvas.height = canvasSize;
      const release = () => { canvas.width = 0; canvas.height = 0; };
      try {
        renderFramedCanvas(canvas, image, frame, view, canvasSize, downloadWithoutClip ? undefined : clipPath);
        canvas.toBlob((blob) => {
          release();
          if (!active) return;
          if (!blob || !blob.size) {
            setError("downloadError");
            return;
          }
          setPrepared({ blob, view, imageVersion });
          setError((previous) => previous === "downloadError" ? null : previous);
        }, "image/png");
      } catch {
        release();
        if (active) setError("downloadError");
      }
    }, 150);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [hasImage, frameReady, imageVersion, view, canvasSize, clipPath, downloadWithoutClip]);

  async function loadFile(file: File | undefined) {
    if (!file) return;
    if (maxFileBytes && file.size > maxFileBytes) {
      setError("fileTooLarge");
      return;
    }
    if (acceptedTypes ? !acceptedTypes.includes(file.type) : !file.type.startsWith("image/")) {
      setError("invalidFile");
      return;
    }

    setError(null);
    const nextUrl = URL.createObjectURL(file);

    try {
      const img = await loadImage(nextUrl);
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = nextUrl;
      baseImgRef.current = img;
      setImageVersion((version) => version + 1);
      setView(INITIAL_VIEW);
      setHasImage(true);
      onImageLoaded?.();
    } catch {
      URL.revokeObjectURL(nextUrl);
      setError("loadError");
    }
  }

  function updateView(next: Partial<ViewState>) {
    setView((prev) => {
      const candidate = { ...prev, ...next };
      if (!baseImgRef.current) return candidate;
      const { clampedX, clampedY } = getFittedImage(baseImgRef.current, candidate, canvasSize);
      return { zoom: candidate.zoom, x: clampedX, y: clampedY };
    });
  }

  function handlePointerEnd(e: React.PointerEvent<HTMLCanvasElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsPanning(false);
    panStartRef.current = null;
  }

  const inputProps = {
    ref: fileInputRef,
    type: "file" as const,
    accept: acceptedTypes?.join(",") ?? "image/*",
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      void loadFile(e.target.files?.[0]);
      e.target.value = "";
    },
  };

  const dropzoneProps = {
    onDrop: (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDraggingFile(false);
      void loadFile(e.dataTransfer.files?.[0]);
    },
    onDragOver: (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (!isDraggingFile) setIsDraggingFile(true);
    },
    onDragLeave: (e: React.DragEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        setIsDraggingFile(false);
      }
    },
  };

  const canvasProps = {
    ref: canvasRef,
    width: canvasSize,
    height: canvasSize,
    onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!hasImage) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsPanning(true);
      panStartRef.current = {
        clientX: e.clientX,
        clientY: e.clientY,
        x: view.x,
        y: view.y,
      };
    },
    onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => {
      const start = panStartRef.current;
      const canvas = canvasRef.current;
      if (!isPanning || !start || !canvas) return;

      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      updateView({
        x: start.x + ((e.clientX - start.clientX) * canvasSize) / rect.width,
        y: start.y + ((e.clientY - start.clientY) * canvasSize) / rect.height,
      });
    },
    onPointerUp: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
  };

  return {
    hasImage,
    downloadReady,
    isDraggingFile,
    isPanning,
    zoom: view.zoom,
    canReset: view.zoom !== 1 || view.x !== 0 || view.y !== 0,
    error,
    inputProps,
    dropzoneProps,
    canvasProps,
    openPicker: () => fileInputRef.current?.click(),
    setZoom: (zoom: number) => updateView({ zoom }),
    reset: () => setView(INITIAL_VIEW),
    nudge: (x: number, y: number) => updateView({ x: view.x + x, y: view.y + y }),
    clearImage: () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
      baseImgRef.current = null;
      setPrepared(null);
      setHasImage(false);
      setView(INITIAL_VIEW);
      setError(null);
    },
    download: () => {
      if (!downloadReady || !prepared) return;
      void saveFramedImage(prepared.blob, downloadFilename).catch(() => setError("downloadError"));
    },
  };
}
