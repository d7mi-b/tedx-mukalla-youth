"use client";
import { useEffect, useState } from "react";
export function useLandingMotionPreference() {
  const [paused, setPaused] = useState(false);
  useEffect(() => () => { delete document.documentElement.dataset.landingMotionPaused; }, []);
  function toggle() {
    const next = document.documentElement.dataset.landingMotionPaused !== "true";
    document.documentElement.dataset.landingMotionPaused = String(next);
    setPaused(next);
  }
  return { paused, toggle };
}
