"use client";

import { useEffect, useRef, useState } from "react";
import {
  CANVAS_SIZE,
  FRAME_SRC,
  INITIAL_VIEW,
  getFittedImage,
  loadImage,
  renderFramedCanvas,
  type ViewState,
} from "../lib/canvas";

export type ImageFramerError = "invalidFile" | "loadError" | "frameError" | null;

export function useImageFramer(downloadFilename: string) {
  const [hasImage, setHasImage] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const [view, setView] = useState<ViewState>(INITIAL_VIEW);
  const [error, setError] = useState<ImageFramerError>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const baseImgRef = useRef<HTMLImageElement | null>(null);
  const frameImgRef = useRef<HTMLImageElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const panStartRef = useRef<{
    clientX: number;
    clientY: number;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    let active = true;

    loadImage(FRAME_SRC)
      .then((frame) => {
        if (!active) return;
        frameImgRef.current = frame;
        setFrameReady(true);
      })
      .catch(() => {
        if (active) setError("frameError");
      });

    return () => {
      active = false;
    };
  }, []);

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
      view
    );
  }, [hasImage, frameReady, view]);

  async function loadFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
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
      setView(INITIAL_VIEW);
      setHasImage(true);
    } catch {
      URL.revokeObjectURL(nextUrl);
      setError("loadError");
    }
  }

  function updateView(next: Partial<ViewState>) {
    setView((prev) => {
      const candidate = { ...prev, ...next };
      if (!baseImgRef.current) return candidate;
      const { clampedX, clampedY } = getFittedImage(baseImgRef.current, candidate);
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
    accept: "image/*",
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
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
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
        x: start.x + ((e.clientX - start.clientX) * CANVAS_SIZE) / rect.width,
        y: start.y + ((e.clientY - start.clientY) * CANVAS_SIZE) / rect.height,
      });
    },
    onPointerUp: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
  };

  return {
    hasImage,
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
    download: () => {
      if (!canvasRef.current || !hasImage) return;
      const link = document.createElement("a");
      link.download = downloadFilename;
      link.href = canvasRef.current.toDataURL("image/png");
      link.click();
    },
  };
}
