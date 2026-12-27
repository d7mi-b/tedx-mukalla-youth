"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { TedxButton } from "@/components/tedx-button";
import { useImageFramer } from "@/features/image-framer/hooks/use-image-framer";
import type { LandingContent } from "../landing-content";
import { TedxBadge } from "./tedx-badge";
import styles from "../styles/join-inline-framer.module.css";
import { referenceFrameOptions } from "../lib/reference-frame-options";

export function JoinInlineFramer({ content }: { content: LandingContent }) {
  const t = useTranslations("framer");
  const zoomId = useId();
  const [editing, setEditing] = useState(false);
  const framer = useImageFramer(t("downloadFilename"), { ...referenceFrameOptions, onImageLoaded: () => setEditing(true) });
  const editMode = framer.hasImage && editing;

  return (
    <div className={styles.editor} data-phase={editMode ? "edit" : framer.hasImage ? "ready" : "preview"}>
      <input {...framer.inputProps} className="sr-only" aria-label={t("dropzone")} />
      <div className={styles.copy}>
        <TedxBadge>{content.join}</TedxBadge>
        <h2 className={styles.title}>{content.faces.inviteTitle}</h2>
        <p className={styles.description}>{editMode ? content.faces.adjustHint : content.faces.inviteDescription}</p>
        {editMode && (
          <>
            <div className={styles.textActions}>
              <button type="button" onClick={framer.openPicker}>{t("changePhoto")}</button>
              <button type="button" onClick={() => { framer.clearImage(); setEditing(false); }}>{content.faces.removePhoto}</button>
            </div>
            <div className={styles.zoom}>
              <label htmlFor={zoomId}>{t("zoom")}</label>
              <input id={zoomId} type="range" min={1} max={4} step={0.01} value={framer.zoom} onChange={(event) => framer.setZoom(Number(event.target.value))} />
              <button type="button" onClick={framer.reset}>{t("reset")}</button>
            </div>
          </>
        )}
        <div className={styles.actions}>
          {!framer.hasImage ? (
            <TedxButton size="lg" className={styles.boat} onClick={framer.openPicker}>{content.upload}</TedxButton>
          ) : editMode ? (
            <TedxButton size="lg" className={`${styles.boat} ${styles.blueBoat}`} onClick={() => setEditing(false)}>{content.faces.confirmPhoto}</TedxButton>
          ) : (
            <>
              <TedxButton size="lg" className={`${styles.boat} ${styles.blueBoat}`} onClick={() => setEditing(true)}>{content.faces.editPhoto}</TedxButton>
              <TedxButton size="lg" className={`${styles.boat} ${styles.blueBoat}`} onClick={framer.download} disabled={!framer.downloadReady}>{t("download")}</TedxButton>
            </>
          )}
        </div>
        {framer.error && <p className={styles.error} role="alert">{t(framer.error)}</p>}
      </div>
      <div className={styles.portrait} {...framer.dropzoneProps}>
        <canvas
          {...framer.canvasProps}
          hidden={!framer.hasImage}
          className={editMode ? styles.editCanvas : styles.canvas}
          tabIndex={editMode ? 0 : -1}
          role="img"
          aria-label={t("canvasLabel")}
          onPointerDown={editMode ? framer.canvasProps.onPointerDown : undefined}
          onPointerMove={editMode ? framer.canvasProps.onPointerMove : undefined}
          onKeyDown={(event) => {
            if (editMode && event.key.startsWith("Arrow")) {
              event.preventDefault();
              framer.nudge(event.key === "ArrowLeft" ? -25 : event.key === "ArrowRight" ? 25 : 0, event.key === "ArrowUp" ? -25 : event.key === "ArrowDown" ? 25 : 0);
            }
          }}
        />
        {!framer.hasImage && (
          <button type="button" className={styles.placeholder} onClick={framer.openPicker} aria-label={t("dropzone")}>
            <Image src="/assets/landing/faces/frame.webp" alt="" fill unoptimized sizes="(max-width: 800px) 74vw, 409px" />
            <span>{content.faces.placeholder}</span>
          </button>
        )}
      </div>
    </div>
  );
}
