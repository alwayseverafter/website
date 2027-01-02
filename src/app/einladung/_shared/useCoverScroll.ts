"use client";

import { useEffect, useRef } from "react";
import { coverProgress } from "./coverProgress";

/**
 * Lets the guest's finger drive the cover.
 *
 * The returned ref goes on the tall wrapper, whose first child is the pinned cover. This
 * only writes two numbers on the track, `--p` while pinned and `--q` while
 * leaving. Which layer moves where is decided in the stylesheet.
 *
 * The listener captures, because scroll events do not bubble and two of the
 * invitations scroll inside a card rather than in the window.
 */
export function useCoverScroll(open: boolean) {
  const track = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = track.current;
    const cover = el?.firstElementChild;
    if (!open || !el || !(cover instanceof HTMLElement)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const paint = () => {
      raf = 0;
      const { pinned, leaving } = coverProgress(
        -el.getBoundingClientRect().top, el.offsetHeight, cover.offsetHeight,
      );
      el.style.setProperty("--p", pinned.toFixed(4));
      el.style.setProperty("--q", leaving.toFixed(4));
      /* Compositor layers only while something is actually moving. R8. */
      el.dataset.moving = String(pinned + leaving > 0 && leaving < 1);
    };
    const queue = () => { raf ||= requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", queue, { capture: true, passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue, { capture: true });
      window.removeEventListener("resize", queue);
      el.style.removeProperty("--p");
      el.style.removeProperty("--q");
      delete el.dataset.moving;
    };
  }, [open]);
  return track;
}
