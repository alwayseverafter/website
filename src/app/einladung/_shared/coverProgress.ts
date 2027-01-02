export type CoverProgress = {
  /** 0 to 1 while the cover is pinned. */
  pinned: number;
  /** 0 to 1 while the cover scrolls away afterwards. */
  leaving: number;
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** `scrolled` is how far the top of the track has moved above the top of the screen. */
export function coverProgress(scrolled: number, track: number, cover: number): CoverProgress {
  const pin = track - cover;
  return {
    pinned: pin > 0 ? clamp(scrolled / pin) : 0,
    leaving: cover > 0 ? clamp((scrolled - Math.max(0, pin)) / cover) : 0,
  };
}
