"use client";

import { Volume2, VolumeX } from "lucide-react";
import type { LandingContent } from "../landing-content";
import { useLandingAudio } from "../hooks/use-landing-audio";
import styles from "../styles/landing-audio.module.css";

export function LandingAudio({ content }: { content: LandingContent }) {
  const { audioRef, playing, failed, toggle, onPlay, onPause, onError } = useLandingAudio();
  const label = playing ? content.pauseAudio : content.playAudio;

  return (
    <div className={styles.control} data-landing-audio-control>
      <audio
        ref={audioRef}
        src="/assets/landing/abbara-identity.mp3"
        preload="none"
        onPlay={onPlay}
        onPause={onPause}
        onEnded={onPause}
        onError={onError}
      />
      {failed && <span role="status" className={styles.feedback}>{content.audioError}</span>}
      <button
        type="button"
        aria-label={label}
        title={label}
        className={styles.button}
        onClick={toggle}
      >
        {playing ? <Volume2 size={22} aria-hidden="true" /> : <VolumeX size={22} aria-hidden="true" />}
        <span className={styles.label}>{label}</span>
      </button>
    </div>
  );
}
