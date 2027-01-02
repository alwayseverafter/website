const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** 0 to 1 while the cover is pinned. `scrolled` is how far the track has moved above the screen. */
export function coverProgress(scrolled: number, track: number, cover: number): number {
  const pin = track - cover;
  return pin > 0 ? clamp(scrolled / pin) : 0;
}

/**
 * Moves `from` towards `to`, covering the same share of the distance per
 * millisecond whatever the frame rate, and lands exactly once it is close.
 */
export function ease(from: number, to: number, ms: number, settle = 90): number {
  const next = from + (to - from) * (1 - Math.exp(-ms / settle));
  return Math.abs(to - next) < 0.0005 ? to : next;
}
