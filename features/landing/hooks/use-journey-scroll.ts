"use client";
import { useEffect, useRef, useState } from "react";
import { journeyHandoff, journeyMotion, storyMessagePosition } from "../lib/journey-motion";
import { applyJourneyMotion, collectJourneyLayers, DEFAULT_JOURNEY_VIEWPORT, journeyStageScrollTarget, measureJourney } from "../lib/journey-scroll-dom";

export function useJourneyScroll() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ progress: 0, ...DEFAULT_JOURNEY_VIEWPORT });

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const scene = sceneRef.current;
    if (!track || !stage || !scene) return;
    const layers = collectJourneyLayers(scene);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let needsMeasurement = true;
    let geometry = { top: 0, distance: 1, ...DEFAULT_JOURNEY_VIEWPORT, viewportHeight: DEFAULT_JOURNEY_VIEWPORT.height, desktop: false };
    let lastStage = -1;
    let lastPercent = -1;
    let lastWidth = -1;
    let lastHeight = -1;
    const update = () => {
      frame = 0;
      if (needsMeasurement) {
        geometry = measureJourney(track, stage, scene);
        needsMeasurement = false;
      }
      const { top, distance, width, height, viewportHeight, desktop, shore } = geometry;
      const handoff = journeyHandoff(window.scrollY - top, distance, viewportHeight, desktop);
      if (track.dataset.journeyPin !== handoff.pin) track.dataset.journeyPin = handoff.pin;
      const landingY = handoff.landingY + "px";
      if (stage.style.getPropertyValue("--journey-landing-y") !== landingY) {
        stage.style.setProperty("--journey-landing-y", landingY);
      }
      const progress = reducedMotion.matches ? 0 : handoff.progress;
      const motion = journeyMotion(progress, width, height, shore);
      applyJourneyMotion(layers, motion, progress);
      const percent = Math.round(progress * 100);
      if (lastStage !== motion.stage || lastPercent !== percent || lastWidth !== width || lastHeight !== height) {
        lastStage = motion.stage;
        lastPercent = percent;
        lastWidth = width;
        lastHeight = height;
        setView({ progress, width, height, shore });
      }
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const requestMeasurement = () => {
      needsMeasurement = true;
      requestUpdate();
    };
    const observer = new ResizeObserver(requestMeasurement);
    observer.observe(track);
    observer.observe(stage);
    observer.observe(scene);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestMeasurement, { passive: true });
    reducedMotion.addEventListener("change", requestMeasurement);
    requestUpdate();
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestMeasurement);
      reducedMotion.removeEventListener("change", requestMeasurement);
    };
  }, []);
  const motion = journeyMotion(view.progress, view.width, view.height, view.shore);
  const messagePosition = storyMessagePosition(motion.stage, view.width, view.height);
  function goToStage(index: number) {
    const track = trackRef.current;
    const stage = stageRef.current;
    const scene = sceneRef.current;
    if (!track || !stage || !scene) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.getElementById("journey-static")?.scrollIntoView({ behavior: "instant" });
      return;
    }
    window.scrollTo({
      top: journeyStageScrollTarget(measureJourney(track, stage, scene), index),
      behavior: "smooth",
    });
  }
  return { trackRef, stageRef, sceneRef, progress: view.progress, motion, messagePosition, goToStage };
}
