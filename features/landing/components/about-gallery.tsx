"use client";

import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";
import type { LandingContent } from "../landing-content";
import { useGallery } from "../hooks/use-gallery";
import styles from "../styles/about-section.module.css";

export function AboutGallery({ content }: { content: LandingContent }) {
  const photos = [
    { src: "/assets/landing/reference/gallery-bay.webp", label: content.galleryCaption },
    { src: "/assets/landing/reference/gallery-harbor.webp", label: content.galleryHarbor },
    { src: "/assets/landing/reference/gallery-coast.webp", label: content.galleryCoast },
    { src: "/assets/landing/reference/gallery-fort.webp", label: content.galleryFort },
    { src: "/assets/landing/reference/gallery-city.webp", label: content.galleryCity }
  ];
  const { galleryRef, index, previous, next } = useGallery(photos.length);
  const active = photos[index];

  return (
    <figure ref={galleryRef} className={styles.album}>
      <div className={styles.shots}>
        <Image key={active.src} src={active.src} alt={active.label} fill unoptimized sizes="(max-width: 800px) 82vw, 35vw" className={styles.galleryPhoto} />
        <Image src="/assets/landing/reference/gallery-boat.webp" alt="" width={600} height={200} unoptimized className={styles.galleryBoat} />
      </div>
      <figcaption className={styles.controls} dir="rtl">
        <button type="button" onClick={previous} aria-label={content.galleryPrevious}><ArrowRight size={20} aria-hidden="true" /></button>
        <span className="sr-only" aria-live="off">{active.label}</span>
        <button type="button" onClick={next} aria-label={content.galleryNext}><ArrowLeft size={20} aria-hidden="true" /></button>
      </figcaption>
    </figure>
  );
}
