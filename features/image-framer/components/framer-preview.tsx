"use client";

import type { CanvasHTMLAttributes, HTMLAttributes, RefObject } from "react";
import { useTranslations } from "next-intl";
import { ImagePlus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FramerPreviewProps {
  variant?: "default" | "landing";
  hasImage: boolean;
  isDraggingFile: boolean;
  isPanning: boolean;
  dropzoneProps: HTMLAttributes<HTMLDivElement>;
  canvasProps: CanvasHTMLAttributes<HTMLCanvasElement> & {
    ref: RefObject<HTMLCanvasElement | null>;
  };
  onUploadClick: () => void;
}

export function FramerPreview({
  variant = "default",
  hasImage,
  isDraggingFile,
  isPanning,
  dropzoneProps,
  canvasProps,
  onUploadClick,
}: FramerPreviewProps) {
  const t = useTranslations("framer");

  return (
    <div
      {...dropzoneProps}
      className={cn(
        "relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border-2 border-dashed transition-colors",
        variant === "landing" && "max-w-[min(100%,340px)] rounded-xl bg-white",
        isDraggingFile
          ? "border-primary bg-primary/10"
          : hasImage
            ? "border-border/60 bg-muted/40"
            : "border-border bg-muted/30 hover:border-primary/60 hover:bg-muted/50"
      )}
    >
      <canvas
        {...canvasProps}
        role="img"
        aria-label={t("canvasLabel")}
        className={cn(
          "block size-full touch-none select-none",
          hasImage
            ? isPanning
              ? "cursor-grabbing"
              : "cursor-grab"
            : "pointer-events-none opacity-45"
        )}
      />

      {!hasImage && (
        <button
          type="button"
          onClick={onUploadClick}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-background/90 text-primary shadow-sm ring-1 ring-border">
            <ImagePlus aria-hidden="true" className="size-6" />
          </span>
          <span className="max-w-[16rem] text-sm font-medium text-foreground">
            {t("dropzone")}
          </span>
          <span className="rounded-full bg-background/80 px-2.5 py-0.5 text-xs text-muted-foreground ring-1 ring-border/70">
            {t("formats")}
          </span>
        </button>
      )}
    </div>
  );
}
