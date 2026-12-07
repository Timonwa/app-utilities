import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubIntlWithout } from "./_test-helpers.js";
import { formatDateToRelative } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-06-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

const ago = (millis: number) => new Date(Date.now() - millis);

describe("formatDateToRelative", () => {
  it("formats past and future instants", () => {
    expect(formatDateToRelative(ago(7_200_000), { locale: "en" })).toBe("2 hours ago");
    expect(formatDateToRelative(ago(-7_200_000), { locale: "en" })).toBe("in 2 hours");
  });

  it("uses named phrases where numeric: auto has them", () => {
    expect(formatDateToRelative(ago(86_400_000), { locale: "en" })).toBe("yesterday");
    expect(formatDateToRelative(new Date(Date.now()), { locale: "en" })).toBe("now");
  });

  it("climbs the unit ladder to weeks", () => {
    expect(formatDateToRelative(ago(14 * 86_400_000), { locale: "en" })).toBe(
      "2 weeks ago",
    );
  });

  it("localises through the locale argument", () => {
    expect(formatDateToRelative(ago(7_200_000), { locale: "fr" })).toBe(
      "il y a 2 heures",
    );
  });

  it("returns an empty string for an invalid date or null", () => {
    expect(formatDateToRelative(new Date(Number.NaN), { locale: "en" })).toBe("");
    expect(formatDateToRelative(null, { locale: "en" })).toBe("");
    expect(formatDateToRelative(undefined, null)).toBe("");
  });

  // An invalid locale used to blank the output.
  it("falls back to the runtime locale for an invalid one", () => {
    for (const locale of ["en_US", "xx-invalid!!"]) {
      expect(formatDateToRelative(ago(7_200_000), { locale })).toBe(
        formatDateToRelative(ago(7_200_000)),
      );
    }
    expect(formatDateToRelative(ago(7_200_000), null)).toBe(
      formatDateToRelative(ago(7_200_000)),
    );
  });

  describe("without Intl.RelativeTimeFormat (React Native's Hermes)", () => {
    beforeEach(() => {
      stubIntlWithout("RelativeTimeFormat");
    });

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    // Used to return "" on Hermes.
    it("falls back to English for any locale", () => {
      expect(formatDateToRelative(ago(7_200_000), { locale: "fr" })).toBe("2 hours ago");
      expect(formatDateToRelative(ago(-3 * 86_400_000))).toBe("in 3 days");
      expect(formatDateToRelative(ago(1000))).toBe("1 second ago");
      expect(formatDateToRelative(ago(-60_000))).toBe("in 1 minute");
    });

    it("uses the same named phrases numeric: auto gives in English", () => {
      expect(formatDateToRelative(ago(0))).toBe("now");
      expect(formatDateToRelative(ago(86_400_000))).toBe("yesterday");
      expect(formatDateToRelative(ago(-86_400_000))).toBe("tomorrow");
      expect(formatDateToRelative(ago(7 * 86_400_000))).toBe("last week");
      expect(formatDateToRelative(ago(-7 * 86_400_000))).toBe("next week");
      expect(formatDateToRelative(ago(31 * 86_400_000))).toBe("last month");
      expect(formatDateToRelative(ago(-366 * 86_400_000))).toBe("next year");
    });

    it("matches what Intl prints in English, thousands separators included", () => {
      vi.unstubAllGlobals();
      const offsets = [0, 1000, 59_600, 7_200_000, 86_400_000, 14 * 86_400_000];
      const huge = 1500 * 366 * 86_400_000;
      const cases = [...offsets, ...offsets.map((offset) => -offset), huge, -huge];
      const withIntl = cases.map((offset) =>
        formatDateToRelative(ago(offset), { locale: "en" }),
      );
      stubIntlWithout("RelativeTimeFormat");
      expect(cases.map((offset) => formatDateToRelative(ago(offset)))).toEqual(withIntl);
    });
  });

  // Rounding used to run after the unit was chosen: "60 seconds ago", "24 hours ago".
  it("carries a rounded value that fills its unit up to the next unit", () => {
    expect(formatDateToRelative(ago(59_600), { locale: "en" })).toBe("1 minute ago");
    expect(formatDateToRelative(ago(59.6 * 60_000), { locale: "en" })).toBe("1 hour ago");
    expect(formatDateToRelative(ago(23.6 * 3_600_000), { locale: "en" })).toBe(
      "yesterday",
    );
    expect(formatDateToRelative(ago(6.6 * 86_400_000), { locale: "en" })).toBe(
      "last week",
    );
    expect(
      formatDateToRelative(ago(11.6 * 4.34524 * 7 * 86_400_000), { locale: "en" }),
    ).toBe("last year");
    expect(formatDateToRelative(ago(-59_600), { locale: "en" })).toBe("in 1 minute");
  });

  it("keeps a value that rounds below the unit's size in that unit", () => {
    expect(formatDateToRelative(ago(59_400), { locale: "en" })).toBe("59 seconds ago");
    expect(formatDateToRelative(ago(22.6 * 3_600_000), { locale: "en" })).toBe(
      "23 hours ago",
    );
  });
});
