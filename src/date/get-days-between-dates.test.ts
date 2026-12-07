import { describe, expect, it } from "vitest";
import { getDaysBetweenDates } from "./index.js";

describe("getDaysBetweenDates", () => {
  it("counts day boundaries crossed, not elapsed 24-hour blocks rounded up", () => {
    // 2 elapsed hours but exactly 1 boundary crossed.
    expect(
      getDaysBetweenDates(new Date(2024, 0, 1, 23, 0), new Date(2024, 0, 2, 1, 0)),
    ).toBe(1);
    expect(getDaysBetweenDates(new Date(2024, 0, 1), new Date(2024, 0, 15))).toBe(14);
  });

  it("is symmetric in its arguments", () => {
    const start = new Date(2024, 0, 1);
    const end = new Date(2024, 0, 15);
    expect(getDaysBetweenDates(end, start)).toBe(getDaysBetweenDates(start, end));
  });

  it("returns 0 within the same calendar day", () => {
    expect(getDaysBetweenDates(new Date(2024, 0, 1, 1), new Date(2024, 0, 1, 23))).toBe(
      0,
    );
  });

  it("counts a 23-hour DST day as one day", () => {
    expect(getDaysBetweenDates(new Date(2024, 2, 10), new Date(2024, 2, 11))).toBe(1);
  });

  it("returns NaN for an Invalid Date, null or undefined", () => {
    expect(getDaysBetweenDates(new Date(Number.NaN), new Date(2024, 0, 1))).toBeNaN();
    expect(getDaysBetweenDates(null, new Date(2024, 0, 1))).toBeNaN();
    expect(getDaysBetweenDates(new Date(2024, 0, 1), undefined)).toBeNaN();
  });
});
