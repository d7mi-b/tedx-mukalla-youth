"use client";

import { useEffect, useRef, useState } from "react";

const AUDIO_PAUSED_KEY = "abbara:audio-paused";

function isUserPaused() {
  try { return sessionStorage.getItem(AUDIO_PAUSED_KEY) === "1"; }
  catch { return false; }
}

function rememberPaused(paused: boolean) {
  try {
    if (paused) sessionStorage.setItem(AUDIO_PAUSED_KEY, "1");
    else sessionStorage.removeItem(AUDIO_PAUSED_KEY);
  } catch { /* Storage may be unavailable in private browsing. */ }
}

function isInterrupted(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}

function isAutoplayBlocked(error: unknown) {
  return error instanceof DOMException && error.name === "NotAllowedError";
}

export function useLandingAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const autoStartPending = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    autoStartPending.current = !isUserPaused();

    const tryAutoStart = () => {
      if (!autoStartPending.current || document.hidden) return;
      if (!audio.paused) {
        autoStartPending.current = false;
        return;
      }

      void audio.play().then(() => {
        autoStartPending.current = false;
      }).catch((error: unknown) => {
        if (isAutoplayBlocked(error) || isInterrupted(error)) return;
        autoStartPending.current = false;
        setFailed(true);
      });
    };

    const onInteraction = (event: Event) => {
      if (!event.isTrusted) return;
      if (event.target instanceof Element && event.target.closest("[data-landing-audio-control]")) return;
      if (event instanceof KeyboardEvent && event.key !== "Enter" && event.key !== " ") return;
      tryAutoStart();
    };

    const pauseWhenHidden = () => {
      if (document.hidden) {
        audio.pause();
      }
    };

    document.addEventListener("click", onInteraction);
    document.addEventListener("keydown", onInteraction);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    tryAutoStart();

    return () => {
      document.removeEventListener("click", onInteraction);
      document.removeEventListener("keydown", onInteraction);
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    autoStartPending.current = false;
    setFailed(false);

    if (!audio.paused) {
      rememberPaused(true);
      audio.pause();
      return;
    }

    rememberPaused(false);
    void audio.play().catch((error: unknown) => {
      if (isInterrupted(error)) return;
      setPlaying(false);
      setFailed(true);
    });
  }

  return {
    audioRef,
    playing,
    failed,
    toggle,
    onPlay: () => {
      autoStartPending.current = false;
      setPlaying(true);
    },
    onPause: () => setPlaying(false),
    onError: () => {
      autoStartPending.current = false;
      setPlaying(false);
      setFailed(true);
    },
  };
}
