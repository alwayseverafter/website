"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const VOLUME = 0.6;
const FADE_MS = 1800;

/**
 * Background music that starts on the opening tap.
 *
 * Browsers refuse sound before a gesture, so `start` has to be called from
 * inside the tap handler. `playing` follows the element's own events rather
 * than our intent, so the button never claims music that was refused.
 */
export function useMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const fade = useRef(0);
  const resume = useRef(false);
  const [playing, setPlaying] = useState(false);

  const start = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    cancelAnimationFrame(fade.current);
    el.volume = 0;
    el.play().then(
      () => {
        const from = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - from) / FADE_MS));
          el.volume = VOLUME * t;
          if (t < 1) fade.current = requestAnimationFrame(step);
        };
        fade.current = requestAnimationFrame(step);
      },
      (error: unknown) => console.warn("Musik konnte nicht starten:", error),
    );
  }, []);

  const toggle = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) start();
    else el.pause();
  }, [start]);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    const sync = () => setPlaying(!el.paused);
    /* A guest who switches apps should not keep hearing the invitation. */
    const onVisibility = () => {
      if (document.hidden) {
        resume.current = !el.paused;
        el.pause();
      } else if (resume.current) {
        resume.current = false;
        start();
      }
    };
    el.addEventListener("play", sync);
    el.addEventListener("pause", sync);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(fade.current);
      resume.current = false;
      el.pause();
      el.removeEventListener("play", sync);
      el.removeEventListener("pause", sync);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [start]);

  return { audio, playing, start, toggle };
}
