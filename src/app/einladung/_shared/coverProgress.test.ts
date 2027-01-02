import { describe, expect, it } from "vitest";
import { coverProgress } from "./coverProgress";

describe("coverProgress", () => {
  it("runs the pinned part first, then the leaving part", () => {
    expect(coverProgress(0, 1700, 1000)).toEqual({ pinned: 0, leaving: 0 });
    expect(coverProgress(350, 1700, 1000)).toEqual({ pinned: 0.5, leaving: 0 });
    expect(coverProgress(700, 1700, 1000)).toEqual({ pinned: 1, leaving: 0 });
    expect(coverProgress(1200, 1700, 1000)).toEqual({ pinned: 1, leaving: 0.5 });
  });
  it("stays in range when the page overscrolls", () => {
    expect(coverProgress(-80, 1700, 1000)).toEqual({ pinned: 0, leaving: 0 });
    expect(coverProgress(9000, 1700, 1000)).toEqual({ pinned: 1, leaving: 1 });
  });
  it("never divides by zero when nothing is pinned", () => {
    expect(coverProgress(500, 1000, 1000)).toEqual({ pinned: 0, leaving: 0.5 });
    expect(coverProgress(0, 0, 0)).toEqual({ pinned: 0, leaving: 0 });
  });
});
