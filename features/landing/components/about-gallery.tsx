"use client";

import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";
import type { LandingContent } from "../landing-content";
import { useGallery } from "../hooks/use-gallery";
import styles from "../styles/about-section.module.css";

export function AboutGallery({ content }: { content: LandingContent }) {
  const photos = [
    { src: "/assets/landing/14419dd55fcffda0.png", label: content.galleryCaption },
    { src: "/assets/landing/reference/gallery-harbor.jpg", label: content.galleryHarbor },
    { src: "/assets/landing/reference/gallery-coast.jpg", label: content.galleryCoast }
  ];
  const { index, previous, next } = useGallery(photos.length);
  const active = photos[index];

  return (
    <figure className={styles.album}>
      <div className={styles.shots}>
        <Image key={active.src} src={active.src} alt={active.label} fill unoptimized sizes="(max-width: 800px) 82vw, 35vw" className={styles.galleryPhoto} />
        <Image src="/assets/landing/reference/gallery-boat.webp" alt="" width={600} height={200} unoptimized className={styles.galleryBoat} />
      </div>
      <figcaption className={styles.controls} dir="rtl">
        <button type="button" onClick={previous} aria-label={content.galleryPrevious}><ArrowRight size={20} aria-hidden="true" /></button>
        <span aria-live="polite">{active.label}</span>
        <button type="button" onClick={next} aria-label={content.galleryNext}><ArrowLeft size={20} aria-hidden="true" /></button>
      </figcaption>
    </figure>
  );
}
