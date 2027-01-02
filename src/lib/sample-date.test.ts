import { describe, expect, it } from "vitest";
import { THEME_IDS } from "@/invite/types";
import { parseCouple, SAMPLE } from "./couple";
import { upcoming } from "./sample-date";
import { sampleCouple } from "./seo";

const TODAY = new Date().toISOString().slice(0, 10);

describe("sample wedding dates", () => {
  it("picks the first occurrence at least 180 days out", () => {
    expect(upcoming("12-15", "2027-01-02")).toBe("2027-12-15");
    /* 162 days away, which is too close, so it moves on a year. */
    expect(upcoming("06-13", "2027-01-02")).toBe("2028-06-13");
    /* Exactly 180 days, and one day short of it. */
    expect(upcoming("07-01", "2027-01-02")).toBe("2027-07-01");
    expect(upcoming("06-30", "2027-01-02")).toBe("2028-06-30");
    /* Late in the year the window itself ends in the next one. */
    expect(upcoming("03-27", "2027-12-01")).toBe("2029-03-27");
    expect(upcoming("06-13", "2027-12-01")).toBe("2028-06-13");
  });

  it("never shows a past date, on the homepage or any style", () => {
    expect(SAMPLE.date > TODAY).toBe(true);
    for (const theme of THEME_IDS) {
      expect(sampleCouple(theme).date > TODAY, theme).toBe(true);
    }
  });
});

describe("a sample date saved in the visitor's browser", () => {
  const stored = (date: string) =>
    parseCouple(JSON.stringify({ a: "Ana", b: "Ben", date, theme: "atelier-blanc" }));

  it("is replaced once it has expired, and the names are kept", () => {
    expect(stored("2026-12-15")).toMatchObject({ a: "Ana", b: "Ben", date: SAMPLE.date });
  });

  it("leaves every other date alone", () => {
    expect(stored("2026-10-03")?.date).toBe("2026-10-03");
    expect(stored("2099-12-15")?.date).toBe("2099-12-15");
  });
});
