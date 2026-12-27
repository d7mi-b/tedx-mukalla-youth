"use client";

import { useEffect, useRef, useState } from "react";

const AUTOPLAY_DELAY = 5000;

export function useGallery(length: number) {
  const [index, setIndex] = useState(0);
  const galleryRef = useRef<HTMLElement>(null);
  const advance = (direction: number) => {
    if (length > 1) setIndex((current) => (current + direction + length) % length);
  };

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || length < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let hovered = gallery.matches(":hover");
    let focused = gallery.contains(document.activeElement);
    let timer: number | undefined;

    const refresh = () => {
      window.clearTimeout(timer);
      if (visible && !hovered && !focused && !reducedMotion.matches && document.visibilityState === "visible") {
        timer = window.setTimeout(() => setIndex((current) => (current + 1) % length), AUTOPLAY_DELAY);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      refresh();
    }, { threshold: 0.35 });
    observer.observe(gallery);

    const onEnter = () => { hovered = true; refresh(); };
    const onLeave = () => { hovered = false; refresh(); };
    const onFocus = () => { focused = true; refresh(); };
    const onBlur = (event: FocusEvent) => {
      focused = event.relatedTarget instanceof Node && gallery.contains(event.relatedTarget);
      refresh();
    };

    gallery.addEventListener("pointerenter", onEnter);
    gallery.addEventListener("pointerleave", onLeave);
    gallery.addEventListener("focusin", onFocus);
    gallery.addEventListener("focusout", onBlur);
    document.addEventListener("visibilitychange", refresh);
    reducedMotion.addEventListener("change", refresh);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      gallery.removeEventListener("pointerenter", onEnter);
      gallery.removeEventListener("pointerleave", onLeave);
      gallery.removeEventListener("focusin", onFocus);
      gallery.removeEventListener("focusout", onBlur);
      document.removeEventListener("visibilitychange", refresh);
      reducedMotion.removeEventListener("change", refresh);
    };
  }, [index, length]);

  return { galleryRef, index, previous: () => advance(-1), next: () => advance(1) };
}
