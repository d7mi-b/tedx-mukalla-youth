"use client";

import { useTranslations } from "next-intl";
import { Download, Move, RotateCcw, Upload, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MAX_ZOOM, MIN_ZOOM, ZOOM_STEP } from "../lib/canvas";

interface FramerControlsProps {
  zoom: number;
  canReset: boolean;
  onZoomChange: (zoom: number) => void;
  onDownload: () => void;
  onChangePhoto: () => void;
  onReset: () => void;
}

export function FramerControls({
  zoom,
  canReset,
  onZoomChange,
  onDownload,
  onChangePhoto,
  onReset,
}: FramerControlsProps) {
  const t = useTranslations("framer");

  return (
    <div className="mt-5 space-y-4">
      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Move aria-hidden="true" className="size-3.5" />
        <span>{t("dragHint")}</span>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/60 px-3.5 py-2.5">
        <ZoomIn aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <label htmlFor="framer-zoom" className="sr-only">
          {t("zoom")}
        </label>
        <input
          id="framer-zoom"
          type="range"
          min={MIN_ZOOM}
          max={MAX_ZOOM}
          step={ZOOM_STEP}
          value={zoom}
          onChange={(e) => onZoomChange(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer accent-primary"
        />
        <span className="w-11 shrink-0 text-end text-xs font-medium tabular-nums text-muted-foreground">
          {Math.round(zoom * 100)}%
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button
          type="button"
          size="lg"
          onClick={onDownload}
          className="min-w-40 flex-1 text-white"
        >
          <Download aria-hidden="true" className="size-4" />
          {t("download")}
        </Button>
        <Button type="button" variant="outline" size="lg" onClick={onChangePhoto}>
          <Upload aria-hidden="true" className="size-4" />
          {t("changePhoto")}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          onClick={onReset}
          aria-label={t("reset")}
          title={t("reset")}
          disabled={!canReset}
        >
          <RotateCcw aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </div>
  );
}
