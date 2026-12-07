import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubIntlWithout } from "../date/_test-helpers.js";
import { formatMillisToShortDuration } from "./index.js";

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

describe("formatMillisToShortDuration", () => {
  it("shows hours and minutes together", () => {
    expect(formatMillisToShortDuration(9_000_000)).toBe("2h 30m");
  });

  it("drops the zero side", () => {
    expect(formatMillisToShortDuration(7_200_000)).toBe("2h");
    expect(formatMillisToShortDuration(300_000)).toBe("5m");
  });

  it('returns "0m" for zero and sub-minute durations', () => {
    expect(formatMillisToShortDuration(0)).toBe("0m");
    expect(formatMillisToShortDuration(59_000)).toBe("0m");
  });

  it("rolls days into hours rather than truncating", () => {
    expect(formatMillisToShortDuration(26 * 3_600_000)).toBe("26h");
  });

  // Used to print "Infinityh".
  it("returns an empty string for null, NaN, infinities and unsafe magnitudes", () => {
    for (const value of [
      Number.NaN,
      Infinity,
      -Infinity,
      Number.MAX_VALUE,
      null,
      undefined,
    ]) {
      expect(formatMillisToShortDuration(value)).toBe("");
    }
  });

  // Negative durations used to read as "0m".
  it("formats a negative duration as its absolute value with a leading minus", () => {
    expect(formatMillisToShortDuration(-9_000_000)).toBe("-2h 30m");
    expect(formatMillisToShortDuration(-300_000)).toBe("-5m");
    expect(formatMillisToShortDuration(-59_000)).toBe("0m");
  });

  it("keeps hours past a day as hours", () => {
    expect(formatMillisToShortDuration(50 * 3_600_000 + 300_000)).toBe("50h 5m");
    expect(formatMillisToShortDuration(1000 * 3_600_000)).toBe("1,000h");
  });

  it("localizes through Intl.DurationFormat", () => {
    expect(formatMillisToShortDuration(9_000_000, { locale: "de" })).toBe(
      new DurationFormat("de", { style: "narrow" }).format({ hours: 2, minutes: 30 }),
    );
  });

  it("spells units out with the long style, for an aria-label", () => {
    expect(formatMillisToShortDuration(9_000_000, { style: "long" })).toBe(
      "2 hours, 30 minutes",
    );
    expect(formatMillisToShortDuration(0, { style: "long" })).toBe("0 minutes");
    expect(formatMillisToShortDuration(-60_000, { style: "short" })).toBe("-1 min");
  });

  it("falls back to the runtime locale for an invalid one and reads null options", () => {
    const runtimeLocale = new DurationFormat().resolvedOptions().locale;
    expect(formatMillisToShortDuration(9_000_000, { locale: "xx-invalid!!" })).toBe(
      formatMillisToShortDuration(9_000_000, { locale: runtimeLocale }),
    );
    expect(formatMillisToShortDuration(9_000_000, null)).toBe("2h 30m");
  });

  describe("without Intl.DurationFormat (React Native's Hermes)", () => {
    beforeEach(() => {
      stubIntlWithout("DurationFormat");
    });

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it("falls back to the same English Intl prints, in every style", () => {
      const cases = [
        0,
        59_000,
        300_000,
        7_200_000,
        9_000_000,
        -9_000_000,
        26 * 3_600_000,
      ];
      const styles = ["long", "short", "narrow"] as const;
      const fallback = styles.map((style) =>
        cases.map((ms) => formatMillisToShortDuration(ms, { locale: "de", style })),
      );
      vi.unstubAllGlobals();
      expect(fallback).toEqual(
        styles.map((style) =>
          cases.map((ms) => formatMillisToShortDuration(ms, { style })),
        ),
      );
      expect(fallback[2]?.[4]).toBe("2h 30m");
    });
  });
});
