import { describe, expect, it } from "vitest";
import { formatMillisToReadableDate } from "./index.js";

describe("formatMillisToReadableDate", () => {
  it("formats the long local date", () => {
    expect(formatMillisToReadableDate(new Date(2024, 0, 15, 12).getTime(), "en-US")).toBe(
      "January 15, 2024",
    );
  });

  it("localises through the locale argument", () => {
    expect(formatMillisToReadableDate(new Date(2024, 0, 15, 12).getTime(), "fr")).toBe(
      "15 janvier 2024",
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
      expect(formatMillisToReadableDate(millis)).toBe("");
    }
  });

  it("returns an empty string for an invalid locale", () => {
    expect(formatMillisToReadableDate(new Date(2024, 0, 15).getTime(), "en_US")).toBe("");
  });

  it("uses dateStyle instead of the long-date defaults rather than throwing", () => {
    expect(
      formatMillisToReadableDate(new Date(2024, 0, 15).getTime(), "en-US", {
        dateStyle: "full",
      }),
    ).toBe("Monday, January 15, 2024");
  });
});
