import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubIntlWithout } from "./_test-helpers.js";
import { formatDateToRelativeShort } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("formatDateToRelativeShort", () => {
  it("formats past instants compactly per unit", () => {
    expect(formatDateToRelativeShort(new Date(2024, 0, 15, 11, 55))).toBe("5m ago");
    expect(formatDateToRelativeShort(new Date(2024, 0, 15, 10, 0))).toBe("2h ago");
    expect(formatDateToRelativeShort(new Date(2024, 0, 12, 12, 0))).toBe("3d ago");
  });

  it("formats future instants with the in prefix", () => {
    expect(formatDateToRelativeShort(new Date(2024, 0, 18, 12))).toBe("in 3d");
  });

  it("uses seconds for the immediate past", () => {
    expect(formatDateToRelativeShort(new Date(2024, 0, 15, 11, 59, 50))).toBe("10s ago");
  });

  it("climbs to months and years", () => {
    expect(formatDateToRelativeShort(new Date(2023, 10, 15, 12))).toBe("2mo ago");
    expect(formatDateToRelativeShort(new Date(2021, 0, 15, 12))).toBe("3y ago");
  });

  it('returns an empty string for an invalid date or null, not "in NaNy"', () => {
    expect(formatDateToRelativeShort(new Date(Number.NaN))).toBe("");
    expect(formatDateToRelativeShort(null)).toBe("");
    expect(formatDateToRelativeShort(undefined)).toBe("");
  });

  it("carries a rounded value that fills its unit up to the next unit", () => {
    const ago = (millis: number) => new Date(Date.now() - millis);
    expect(formatDateToRelativeShort(ago(59_600))).toBe("1m ago");
    expect(formatDateToRelativeShort(ago(59.6 * 60_000))).toBe("1h ago");
    expect(formatDateToRelativeShort(ago(23.6 * 3_600_000))).toBe("1d ago");
    expect(formatDateToRelativeShort(ago(6.6 * 86_400_000))).toBe("1w ago");
    expect(formatDateToRelativeShort(ago(11.6 * 4.34524 * 7 * 86_400_000))).toBe(
      "1y ago",
    );
    expect(formatDateToRelativeShort(new Date(Date.now() + 59_600))).toBe("in 1m");
    expect(formatDateToRelativeShort(ago(59_400))).toBe("59s ago");
  });

  // Used to print "0s ago" at the current instant and "in 0s" just after it.
  it('returns "now" within half a second either side', () => {
    expect(formatDateToRelativeShort(new Date(Date.now()))).toBe("now");
    expect(formatDateToRelativeShort(new Date(Date.now() - 400))).toBe("now");
    expect(formatDateToRelativeShort(new Date(Date.now() + 400))).toBe("now");
    expect(formatDateToRelativeShort(new Date(Date.now() - 600))).toBe("1s ago");
  });
});

describe("formatDateToRelativeShort with a locale", () => {
  const ago = (millis: number) => new Date(Date.now() - millis);
  const narrow = (locale: string, numeric: "auto" | "always") =>
    new Intl.RelativeTimeFormat(locale, { style: "narrow", numeric });

  it("keeps the exact English output by default", () => {
    expect(formatDateToRelativeShort(ago(5000))).toBe("5s ago");
    expect(formatDateToRelativeShort(ago(5 * 3_600_000), { locale: "en" })).toBe(
      "5h ago",
    );
    expect(formatDateToRelativeShort(ago(5 * 7 * 86_400_000 - 1))).toBe("1mo ago");
    expect(formatDateToRelativeShort(ago(14 * 86_400_000))).toBe("2w ago");
  });

  it("localizes through Intl's narrow style", () => {
    expect(formatDateToRelativeShort(ago(300_000), { locale: "de" })).toBe(
      narrow("de", "always").format(-5, "minute"),
    );
    expect(formatDateToRelativeShort(ago(-3 * 86_400_000), { locale: "fr" })).toBe(
      narrow("fr", "always").format(3, "day"),
    );
    expect(formatDateToRelativeShort(ago(0), { locale: "de" })).toBe(
      narrow("de", "auto").format(0, "second"),
    );
  });

  // numeric: "auto" would give "yesterday" and "last week" here.
  it("never uses named phrases for one unit", () => {
    expect(formatDateToRelativeShort(ago(86_400_000))).toBe("1d ago");
    expect(formatDateToRelativeShort(ago(-7 * 86_400_000))).toBe("in 1w");
  });

  it("falls back to the runtime locale for an invalid one and reads null options", () => {
    const date = ago(300_000);
    const runtimeLocale = new Intl.RelativeTimeFormat().resolvedOptions().locale;
    expect(formatDateToRelativeShort(date, { locale: "xx-invalid!!" })).toBe(
      formatDateToRelativeShort(date, { locale: runtimeLocale }),
    );
    expect(formatDateToRelativeShort(date, null)).toBe("5m ago");
    expect(formatDateToRelativeShort(date, {})).toBe("5m ago");
  });

  describe("without Intl.RelativeTimeFormat (React Native's Hermes)", () => {
    beforeEach(() => {
      stubIntlWithout("RelativeTimeFormat");
    });

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it("falls back to the English strings for any locale", () => {
      expect(formatDateToRelativeShort(ago(300_000), { locale: "de" })).toBe("5m ago");
      expect(formatDateToRelativeShort(ago(-3 * 86_400_000))).toBe("in 3d");
      expect(formatDateToRelativeShort(ago(0))).toBe("now");
      expect(formatDateToRelativeShort(ago(60 * 86_400_000))).toBe("2mo ago");
      expect(formatDateToRelativeShort(ago(3 * 366 * 86_400_000))).toBe("3y ago");
    });

    it("matches what Intl prints in English, thousands separators included", () => {
      vi.unstubAllGlobals();
      const offsets = [1000, 59_600, 7_200_000, 86_400_000, 14 * 86_400_000];
      const huge = 1500 * 366 * 86_400_000;
      const cases = [...offsets, ...offsets.map((offset) => -offset), huge, -huge];
      const withIntl = cases.map((offset) => formatDateToRelativeShort(ago(offset)));
      stubIntlWithout("RelativeTimeFormat");
      expect(cases.map((offset) => formatDateToRelativeShort(ago(offset)))).toEqual(
        withIntl,
      );
    });
  });
});
