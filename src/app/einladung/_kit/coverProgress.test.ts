import { describe, expect, it } from "vitest";
import { coverProgress, ease } from "./coverProgress";

describe("coverProgress", () => {
  it("runs from 0 to 1 over the pinned distance and stays there", () => {
    expect(coverProgress(-50, 2000, 800)).toBe(0);
    expect(coverProgress(600, 2000, 800)).toBe(0.5);
    expect(coverProgress(5000, 2000, 800)).toBe(1);
  });

  it("stays at 0 when the track is no taller than the cover", () => {
    expect(coverProgress(300, 800, 800)).toBe(0);
  });
});

describe("ease", () => {
  it("covers the same ground at 60 and 120 frames per second", () => {
    const once = ease(0, 1, 16);
    const twice = ease(ease(0, 1, 8), 1, 8);
    expect(twice).toBeCloseTo(once, 10);
  });

  it("lands exactly on the target", () => {
    expect(ease(0.9998, 1, 16)).toBe(1);
  });
});
