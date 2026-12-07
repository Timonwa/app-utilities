import { describe, expect, it } from "vitest";
import { formatMillisToIsoDate } from "./index.js";

describe("formatMillisToIsoDate", () => {
  it("returns the LOCAL calendar date as YYYY-MM-DD", () => {
    expect(formatMillisToIsoDate(new Date(2024, 0, 15).getTime())).toBe("2024-01-15");
  });

  it("stays on the local day right up to midnight", () => {
    expect(formatMillisToIsoDate(new Date(2024, 0, 15, 23, 59, 59).getTime())).toBe(
      "2024-01-15",
    );
  });

  it("zero-pads single-digit months and days", () => {
    expect(formatMillisToIsoDate(new Date(2024, 8, 5).getTime())).toBe("2024-09-05");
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
      expect(formatMillisToIsoDate(millis)).toBe("");
    }
  });

  it("returns the calendar date in a timeZone when one is given", () => {
    expect(
      formatMillisToIsoDate(Date.UTC(2026, 2, 8, 23, 30), { timeZone: "Africa/Lagos" }),
    ).toBe("2026-03-09");
    expect(formatMillisToIsoDate(0, { timeZone: "Mars/Olympus" })).toBe("");
  });
});
