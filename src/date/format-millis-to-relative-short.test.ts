import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubIntlWithout } from "./_test-helpers.js";
import { formatMillisToRelativeShort } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("formatMillisToRelativeShort", () => {
  it("formats past and future compactly", () => {
    expect(formatMillisToRelativeShort(new Date(2024, 0, 15, 11, 55).getTime())).toBe(
      "5m ago",
    );
    expect(formatMillisToRelativeShort(new Date(2024, 0, 18, 12).getTime())).toBe(
      "in 3d",
    );
  });

  it("returns an empty string for non-finite input", () => {
    expect(formatMillisToRelativeShort(Number.NaN)).toBe("");
    expect(formatMillisToRelativeShort(Number.POSITIVE_INFINITY)).toBe("");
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
      expect(formatMillisToRelativeShort(millis)).toBe("");
    }
  });

  it("carries a rounded value up to the next unit", () => {
    expect(formatMillisToRelativeShort(Date.now() - 59_600)).toBe("1m ago");
  });
  it("localizes through the locale option, falling back to English without Intl", () => {
    const millis = new Date(2024, 0, 15, 11, 55).getTime();
    const narrow = new Intl.RelativeTimeFormat("fr", {
      style: "narrow",
      numeric: "always",
    });
    expect(formatMillisToRelativeShort(millis, { locale: "fr" })).toBe(
      narrow.format(-5, "minute"),
    );
    expect(formatMillisToRelativeShort(millis, null)).toBe("5m ago");
    stubIntlWithout("RelativeTimeFormat");
    try {
      expect(formatMillisToRelativeShort(millis, { locale: "fr" })).toBe("5m ago");
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
