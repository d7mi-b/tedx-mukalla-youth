"use client";

import { useCallback, useEffect, useRef } from "react";
import { clamp } from "../lib/journey-motion";
import { facesMotion, facesPin } from "../lib/faces-motion";

type Geometry = { top: number; distance: number; width: number; height: number };
const RESPONSE_TIME = 128;

function measure(section: HTMLElement, stage: HTMLElement): Geometry {
  const bounds = section.getBoundingClientRect();
  return {
    top: bounds.top + window.scrollY,
    distance: Math.max(1, bounds.height - stage.clientHeight),
    width: stage.clientWidth,
    height: Math.max(1, stage.clientHeight)
  };
}

function setStyle(element: HTMLElement | null, property: string, value: string) {
  if (element && element.style.getPropertyValue(property) !== value) element.style.setProperty(property, value);
}

export function useJoinFacesScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const words = [...stage.querySelectorAll<HTMLElement>("[data-face-word]")];
    const faces = [...stage.querySelectorAll<HTMLElement>("[data-face-portrait]")];
    const invitation = stage.querySelector<HTMLElement>("[data-faces-invitation]");
    const cue = stage.querySelector<HTMLElement>("[data-face-cue]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let stale = true;
    let geometry = measure(section, stage);
    let current: number | undefined;
    let previousTime = 0;

    function update(now: number) {
      frame = 0;
      if (stale) {
        geometry = measure(section!, stage!);
        stale = false;
      }
      const offset = window.scrollY - geometry.top;
      const pin = reduced.matches ? "static" : facesPin(offset, geometry.distance);
      if (section!.dataset.facesPin !== pin) section!.dataset.facesPin = pin;
      const target = reduced.matches ? 1 : clamp(offset / geometry.distance);
      const quiet = reduced.matches || document.documentElement.dataset.landingMotionPaused === "true";
      const elapsed = previousTime ? Math.min(64, now - previousTime) : 16;
      previousTime = now;
      if (current === undefined || quiet || pin !== "active" || Math.abs(target - current) < 0.0002) current = target;
      else current += (target - current) * (1 - Math.exp(-elapsed / RESPONSE_TIME));
      const motion = facesMotion(current, geometry.width, geometry.height, quiet);

      words.forEach((word, index) => setStyle(word, "opacity", String(motion.wordOpacities[index])));
      faces.forEach((face, index) => {
        const pose = motion.faces[index];
        setStyle(face, "width", pose.diameter + "px");
        setStyle(face, "opacity", String(pose.opacity));
        setStyle(face, "transform", `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.rotation}deg) scale(${pose.scale})`);
      });
      setStyle(cue, "opacity", String(motion.cueOpacity));
      if (invitation) {
        setStyle(invitation, "opacity", String(motion.invitationOpacity));
        setStyle(invitation, "transform", `translate3d(0, ${motion.invitationOffset}%, 0)`);
        const ready = reduced.matches || motion.invitationReady;
        if (invitation.inert === ready) invitation.inert = !ready;
        const hidden = String(!ready);
        if (invitation.getAttribute("aria-hidden") !== hidden) invitation.setAttribute("aria-hidden", hidden);
      }
      if (current !== target) schedule();
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const remeasure = () => { stale = true; schedule(); };
    const observer = new ResizeObserver(remeasure);
    observer.observe(section);
    observer.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure, { passive: true });
    reduced.addEventListener("change", remeasure);
    const preference = new MutationObserver(schedule);
    preference.observe(document.documentElement, { attributes: true, attributeFilter: ["data-landing-motion-paused"] });
    schedule();

    return () => {
      observer.disconnect();
      preference.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
      reduced.removeEventListener("change", remeasure);
    };
  }, []);

  const seek = useCallback((progress: number) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      section.querySelector("[data-faces-invitation]")?.scrollIntoView({ behavior: "instant" });
      return;
    }
    const geometry = measure(section, stage);
    window.scrollTo({ top: geometry.top + clamp(progress) * geometry.distance, behavior: "smooth" });
  }, []);

  return { sectionRef, stageRef, seek };
}
