import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubIntlWithout } from "./_test-helpers.js";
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
    expect(
      formatMillisToRelative(new Date(2024, 0, 15, 10).getTime(), { locale: "en" }),
    ).toBe("2 hours ago");
    expect(
      formatMillisToRelative(new Date(2024, 0, 18, 12).getTime(), { locale: "en" }),
    ).toBe("in 3 days");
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

  it("falls back to the runtime locale for an invalid one and reads null options", () => {
    const millis = Date.now() - 7_200_000;
    expect(formatMillisToRelative(millis, { locale: "xx-invalid!!" })).toBe(
      formatMillisToRelative(millis),
    );
    expect(formatMillisToRelative(millis, null)).toBe(formatMillisToRelative(millis));
  });

  it("falls back to English without Intl.RelativeTimeFormat", () => {
    stubIntlWithout("RelativeTimeFormat");
    try {
      expect(formatMillisToRelative(Date.now() - 7_200_000, { locale: "de" })).toBe(
        "2 hours ago",
      );
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("carries a rounded value up to the next unit", () => {
    expect(formatMillisToRelative(Date.now() - 23.6 * 3_600_000, { locale: "en" })).toBe(
      "yesterday",
    );
  });
});
