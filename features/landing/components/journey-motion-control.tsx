"use client";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { useLandingMotionPreference } from "../hooks/use-landing-motion-preference";
import styles from "../styles/journey-section.module.css";

export function JourneyMotionControl() {
  const t = useTranslations("landing");
  const { paused, toggle } = useLandingMotionPreference();
  return <button type="button" className={styles.motionControl} data-journey-enter-part="hint" onClick={toggle} aria-pressed={paused} aria-label={paused ? t("resumeMotion") : t("pauseMotion")}>
    {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
    <span>{paused ? t("resumeMotion") : t("pauseMotion")}</span>
  </button>;
}
