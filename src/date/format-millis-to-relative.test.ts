import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatMillisToRelative } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("formatMillisToRelative", () => {
  it("formats past and future through Intl", () => {
    expect(formatMillisToRelative(new Date(2024, 0, 15, 10).getTime(), "en")).toBe(
      "2 hours ago",
    );
    expect(formatMillisToRelative(new Date(2024, 0, 18, 12).getTime(), "en")).toBe(
      "in 3 days",
    );
  });

  it("returns an empty string for non-finite input", () => {
    expect(formatMillisToRelative(Number.NaN)).toBe("");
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
      expect(formatMillisToRelative(millis)).toBe("");
    }
  });

  it("carries a rounded value up to the next unit", () => {
    expect(formatMillisToRelative(Date.now() - 23.6 * 3_600_000, "en")).toBe("yesterday");
  });
});
