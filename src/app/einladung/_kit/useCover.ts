"use client";

import { useEffect, useRef } from "react";
import { coverProgress, ease } from "./coverProgress";

const GLIDE_MS = 3600;
/** How far the opening glide goes, as a share of the pinned distance. */
const GLIDE_TO = 0.62;

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Runs the cover. The ref goes on the tall track, whose first child is pinned.
 *
 * Current browsers tie the layers to the scroll position in the stylesheet
 * (`view-timeline`), so nothing here runs while the guest scrolls. Older ones
 * get the same keyframes, driven by `--p` and eased so wheel steps do not show.
 */
export function useCover(open: boolean) {
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = track.current;
    const cover = el?.firstElementChild;
    if (!open || !el || !(cover instanceof HTMLElement) || calm()) return;
    if (CSS.supports("animation-timeline: view()")) return;

    let raf = 0;
    let last = 0;
    let shown = 0;
    const paint = (now: number) => {
      const goal = coverProgress(-el.getBoundingClientRect().top, el.offsetHeight, cover.offsetHeight);
      shown = ease(shown, goal, last ? now - last : 16);
      last = now;
      el.style.setProperty("--p", shown.toFixed(4));
      raf = shown === goal ? 0 : requestAnimationFrame(paint);
      if (!raf) last = 0;
    };
    const queue = () => { raf ||= requestAnimationFrame(paint); };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      el.style.removeProperty("--p");
    };
  }, [open]);

  /* After the opening tap the page shows its own way down. Any touch stops it. */
  useEffect(() => {
    const el = track.current;
    if (!open || !el || calm()) return;
    const from = window.scrollY;
    const way = (el.offsetHeight - window.innerHeight) * GLIDE_TO;
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    const step = (now: number) => {
      /* A slow frame pauses the glide rather than making it jump. */
      if (last) elapsed += Math.min(34, now - last);
      last = now;
      const t = Math.min(1, elapsed / GLIDE_MS);
      window.scrollTo(0, from + (way * (1 - Math.cos(Math.PI * t))) / 2);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    const wait = window.setTimeout(() => { raf = requestAnimationFrame(step); }, 1100);
    const stop = () => { window.clearTimeout(wait); cancelAnimationFrame(raf); };
    const events = ["touchstart", "wheel", "keydown", "mousedown"] as const;
    for (const e of events) window.addEventListener(e, stop, { passive: true });
    return () => {
      stop();
      for (const e of events) window.removeEventListener(e, stop);
    };
  }, [open]);

  return track;
}
