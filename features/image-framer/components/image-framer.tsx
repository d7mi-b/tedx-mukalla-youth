"use client";

import { useTranslations } from "next-intl";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useImageFramer } from "../hooks/use-image-framer";
import { FramerControls } from "./framer-controls";
import { FramerPreview } from "./framer-preview";

export default function ImageFramer() {
  const t = useTranslations("framer");
  const framer = useImageFramer(t("downloadFilename"));

  return (
    <section
      aria-labelledby="image-framer-title"
      className="w-full max-w-lg rounded-2xl border border-border/70 bg-card/80 p-5 shadow-sm backdrop-blur-sm transition-colors sm:p-7"
    >
      <div className="mb-5 space-y-1.5 text-center">
        <h2
          id="image-framer-title"
          className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          {t("title")}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t("subtitle")}
        </p>
      </div>

      <input {...framer.inputProps} className="sr-only" aria-label={t("dropzone")} />

      <FramerPreview
        hasImage={framer.hasImage}
        isDraggingFile={framer.isDraggingFile}
        isPanning={framer.isPanning}
        dropzoneProps={framer.dropzoneProps}
        canvasProps={framer.canvasProps}
        onUploadClick={framer.openPicker}
      />

      {framer.error && (
        <p role="alert" className="mt-3 text-center text-sm font-medium text-destructive">
          {t(framer.error)}
        </p>
      )}

      {framer.hasImage ? (
        <FramerControls
          zoom={framer.zoom}
          canReset={framer.canReset}
          onZoomChange={framer.setZoom}
          onDownload={framer.download}
          onChangePhoto={framer.openPicker}
          onReset={framer.reset}
        />
      ) : (
        <div className="mt-5 flex justify-center">
          <Button
            type="button"
            size="lg"
            onClick={framer.openPicker}
            className="w-full max-w-sm text-white"
          >
            <Upload aria-hidden="true" className="size-4" />
            {t("dropzone")}
          </Button>
        </div>
      )}
    </section>
  );
}
