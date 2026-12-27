"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TedxButton } from "@/components/tedx-button";
import { cn } from "@/lib/utils";
import styles from "../styles/image-framer.module.css";
import { useImageFramer } from "../hooks/use-image-framer";
import { FramerControls } from "./framer-controls";
import { FramerPreview } from "./framer-preview";

export default function ImageFramer({ variant = "default" }: { variant?: "default" | "landing" }) {
  const t = useTranslations("framer");
  const titleId = useId();
  const framer = useImageFramer(t("downloadFilename"));
  const isLanding = variant === "landing";
  const UploadButton = isLanding ? TedxButton : Button;

  return (
    <section
      aria-labelledby={isLanding ? undefined : titleId}
      className={cn("w-full", isLanding ? "mx-auto max-w-lg" : "max-w-lg rounded-2xl border border-border/70 bg-card/80 p-5 shadow-sm backdrop-blur-sm transition-colors sm:p-7")}
    >
      {!isLanding && <div className="mb-5 space-y-1.5 text-center">
        <h2
          id={titleId}
          className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          {t("title")}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t("subtitle")}
        </p>
      </div>}

      <input {...framer.inputProps} className="sr-only" aria-label={t("dropzone")} />

      <FramerPreview
        variant={variant}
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
          variant={variant}
          zoom={framer.zoom}
          canReset={framer.canReset}
          downloadReady={framer.downloadReady}
          onZoomChange={framer.setZoom}
          onDownload={framer.download}
          onChangePhoto={framer.openPicker}
          onReset={framer.reset}
        />
      ) : (
        <div className="mt-5 flex justify-center">
          <UploadButton
            type="button"
            size="lg"
            onClick={framer.openPicker}
            className={cn("w-full max-w-sm text-white", isLanding && styles.action, isLanding && styles.upload)}
          >
            <Upload aria-hidden="true" className="size-4" />
            {t(isLanding ? "upload" : "dropzone")}
          </UploadButton>
        </div>
      )}
    </section>
  );
}
