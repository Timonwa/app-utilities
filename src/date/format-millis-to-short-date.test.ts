import { describe, expect, it } from "vitest";
import { formatMillisToShortDate } from "./index.js";

describe("formatMillisToShortDate", () => {
  it("formats the numeric short date with a 2-digit year", () => {
    expect(formatMillisToShortDate(new Date(2024, 0, 15).getTime(), "en-US")).toBe(
      "1/15/24",
    );
  });

  it("respects day-first locales", () => {
    expect(formatMillisToShortDate(new Date(2024, 0, 15).getTime(), "en-GB")).toBe(
      "15/01/24",
    );
  });

  it("returns an empty string for null, NaN and millis beyond a Date's range", () => {
    for (const millis of [
      null,
      undefined,
      Number.NaN,
      Number.POSITIVE_INFINITY,
      9e15,
      -9e15,
    ]) {
      expect(formatMillisToShortDate(millis)).toBe("");
    }
  });

  it("returns an empty string for an invalid locale", () => {
    expect(formatMillisToShortDate(new Date(2024, 0, 15).getTime(), "en_US")).toBe("");
  });
});
