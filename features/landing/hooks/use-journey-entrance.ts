"use client";

import { useEffect, type RefObject } from "react";
import { journeyMotion } from "../lib/journey-motion";

const ENTRANCE_DURATION = 3200;

export function useJourneyEntrance(trackRef: RefObject<HTMLElement | null>, stageRef: RefObject<HTMLDivElement | null>, sceneRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const scene = sceneRef.current;
    if (!track || !stage || !scene) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let timer = 0;
    let disposed = false;

    const finish = () => {
      track.dataset.journeyIntro = "done";
      if (frame) window.cancelAnimationFrame(frame);
      if (timer) window.clearTimeout(timer);
      frame = 0;
      timer = 0;
    };

    const skipIfScrolled = () => {
      if (window.scrollY > 4) finish();
    };
    const onPreferenceChange = () => {
      if (preference.matches) finish();
    };
    const onResize = () => {
      if (track.dataset.journeyIntro === "playing") finish();
    };

    if (preference.matches || window.scrollY > 4 || (window.location.hash && window.location.hash !== "#journey")) {
      finish();
      return;
    }

    const begin = () => {
      if (disposed || track.dataset.journeyIntro === "done") return;
      const slot = track.querySelector<HTMLElement>("[data-intro-logo-slot]");
      const photo = slot?.querySelector<HTMLImageElement>("[data-intro-photo]");
      if (!slot || !photo?.complete || !photo.naturalWidth) {
        finish();
        return;
      }
      const logoBounds = slot.getBoundingClientRect();
      const stageBounds = stage.getBoundingClientRect();
      if (logoBounds.width < 1 || logoBounds.height < 1) {
        finish();
        return;
      }
      const scale = Math.max(1, Math.min(stageBounds.width * 0.82 / logoBounds.width, stageBounds.height * 0.66 / logoBounds.height));
      const y = stageBounds.top + stageBounds.height / 2 - (logoBounds.top + logoBounds.height / 2);
      slot.style.setProperty("--journey-intro-scale", String(scale));
      slot.style.setProperty("--journey-intro-y", y + "px");
      track.dataset.journeyIntro = "playing";
      timer = window.setTimeout(finish, ENTRANCE_DURATION);
    };

    const readyDeadline = performance.now() + 1800;
    const waitForPhoto = () => {
      if (disposed || track.dataset.journeyIntro === "done") return;
      const slot = track.querySelector<HTMLElement>("[data-intro-logo-slot]");
      const photo = slot?.querySelector<HTMLImageElement>("[data-intro-photo]");
      const scale = journeyMotion(0, scene.clientWidth, scene.clientHeight).scale;
      const expectedLogoWidth = Math.max(135, 285 * Math.min(1, Math.max(0.52, scale)));
      const layoutReady = slot && Math.abs(slot.getBoundingClientRect().width - expectedLogoWidth) < 1;
      if (photo?.complete && photo.naturalWidth && layoutReady) begin();
      else if (performance.now() >= readyDeadline) finish();
      else frame = window.requestAnimationFrame(waitForPhoto);
    };

    // Let the scroll hook settle the responsive artboard and logo size first.
    frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(waitForPhoto);
    });
    window.addEventListener("scroll", skipIfScrolled, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointerdown", finish, { passive: true });
    window.addEventListener("keydown", finish, { passive: true });
    preference.addEventListener("change", onPreferenceChange);

    return () => {
      disposed = true;
      if (frame) window.cancelAnimationFrame(frame);
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("scroll", skipIfScrolled);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
      preference.removeEventListener("change", onPreferenceChange);
    };
  }, [trackRef, stageRef, sceneRef]);
}
