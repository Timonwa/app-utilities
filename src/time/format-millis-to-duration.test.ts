import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubIntlWithout } from "../date/_test-helpers.js";
import { formatMillisToDuration } from "./index.js";

// TypeScript's libs don't declare Intl.DurationFormat yet.
const { DurationFormat } = Intl as unknown as {
  DurationFormat: new (
    locale?: string,
    options?: Record<string, string>,
  ) => {
    format(duration: Record<string, number>): string;
    resolvedOptions(): { locale: string };
  };
};

describe("formatMillisToDuration", () => {
  it("names every non-zero unit, comma-separated", () => {
    expect(formatMillisToDuration(90_061_000)).toBe("1 day, 1 hour, 1 minute, 1 second");
  });

  it("skips zero units in the middle", () => {
    expect(formatMillisToDuration(86_400_000 + 5000)).toBe("1 day, 5 seconds");
  });

  it("pluralises correctly", () => {
    expect(formatMillisToDuration(2 * 86_400_000 + 2 * 3_600_000)).toBe(
      "2 days, 2 hours",
    );
  });

  it('returns "0 seconds" for zero and sub-second durations', () => {
    expect(formatMillisToDuration(0)).toBe("0 seconds");
    expect(formatMillisToDuration(999)).toBe("0 seconds");
  });

  it("floors partial seconds", () => {
    expect(formatMillisToDuration(1999)).toBe("1 second");
  });

  // Used to print "Infinity days" and "NaN seconds"-style garbage.
  it("returns an empty string for null, NaN, infinities and unsafe magnitudes", () => {
    for (const value of [
      Number.NaN,
      Infinity,
      -Infinity,
      Number.MAX_VALUE,
      null,
      undefined,
    ]) {
      expect(formatMillisToDuration(value)).toBe("");
    }
  });

  // Negative durations used to read as "0 seconds".
  it("formats a negative duration as its absolute value with a leading minus", () => {
    expect(formatMillisToDuration(-61_000)).toBe("-1 minute, 1 second");
    expect(formatMillisToDuration(-90_061_000)).toBe(
      "-1 day, 1 hour, 1 minute, 1 second",
    );
    expect(formatMillisToDuration(-500)).toBe("0 seconds");
  });

  it("counts days without rolling them into a larger unit", () => {
    expect(formatMillisToDuration(400 * 86_400_000)).toBe("400 days");
  });

  // Intl.DurationFormat groups thousands; the hand-built output used to print "1234 days".
  it("groups thousands in a large unit", () => {
    expect(formatMillisToDuration(1234 * 86_400_000)).toBe("1,234 days");
  });

  it("localizes through Intl.DurationFormat", () => {
    expect(formatMillisToDuration(90_061_000, { locale: "de" })).toBe(
      new DurationFormat("de", { style: "long" }).format({
        days: 1,
        hours: 1,
        minutes: 1,
        seconds: 1,
      }),
    );
    expect(formatMillisToDuration(0, { locale: "fr" })).toBe(
      new DurationFormat("fr", { style: "long", secondsDisplay: "always" }).format({
        seconds: 0,
      }),
    );
  });

  it("abbreviates with the short and narrow styles", () => {
    expect(formatMillisToDuration(90_061_000, { style: "short" })).toBe(
      "1 day, 1 hr, 1 min, 1 sec",
    );
    expect(formatMillisToDuration(-90_061_000, { style: "narrow" })).toBe("-1d 1h 1m 1s");
  });

  it("falls back to the runtime locale for an invalid one and reads null options", () => {
    const runtimeLocale = new DurationFormat().resolvedOptions().locale;
    expect(formatMillisToDuration(90_061_000, { locale: "xx-invalid!!" })).toBe(
      formatMillisToDuration(90_061_000, { locale: runtimeLocale }),
    );
    expect(formatMillisToDuration(61_000, null)).toBe("1 minute, 1 second");
  });

  describe("without Intl.DurationFormat (React Native's Hermes)", () => {
    beforeEach(() => {
      stubIntlWithout("DurationFormat");
    });

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it("falls back to the same English Intl prints, in every style", () => {
      const cases = [0, 999, 1999, 61_000, -61_000, 90_061_000, -90_061_000, 86_405_000];
      const styles = ["long", "short", "narrow"] as const;
      const fallback = styles.map((style) =>
        cases.map((ms) => formatMillisToDuration(ms, { locale: "de", style })),
      );
      vi.unstubAllGlobals();
      expect(fallback).toEqual(
        styles.map((style) => cases.map((ms) => formatMillisToDuration(ms, { style }))),
      );
      expect(fallback[0]?.[5]).toBe("1 day, 1 hour, 1 minute, 1 second");
    });

    it("groups thousands like Intl", () => {
      expect(formatMillisToDuration(1234 * 86_400_000)).toBe("1,234 days");
    });
  });
});
