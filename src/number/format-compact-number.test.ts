import { describe, expect, it } from "vitest";
import { formatCompactNumber } from "./index.js";

describe("formatCompactNumber", () => {
  it("formats in compact notation via Intl", () => {
    expect(formatCompactNumber(1_500_000, { locale: "en-US" })).toBe("1.5M");
    expect(formatCompactNumber(82_000, { locale: "en-US" })).toBe("82K");
    expect(formatCompactNumber(Number.NaN, { locale: "en-US" })).toBe("");
  });

  it("localizes instead of hardcoding English suffixes", () => {
    expect(formatCompactNumber(1_500_000, { locale: "ja-JP" })).toBe("150万");
  });

  it("keeps small and negative values sensible", () => {
    expect(formatCompactNumber(950, { locale: "en-US" })).toBe("950");
    expect(formatCompactNumber(-1500, { locale: "en-US" })).toBe("-1.5K");
  });

  it("returns an empty string for missing and infinite values", () => {
    expect(formatCompactNumber(null, { locale: "en-US" })).toBe("");
    expect(formatCompactNumber(undefined, { locale: "en-US" })).toBe("");
    expect(formatCompactNumber(Number.POSITIVE_INFINITY, { locale: "en-US" })).toBe("");
    expect(formatCompactNumber(Number.NEGATIVE_INFINITY, { locale: "en-US" })).toBe("");
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatCompactNumber(1500, { locale: "en_US" })).toBe(
      formatCompactNumber(1500),
    );
  });
});

describe("formatCompactNumber negative zero", () => {
  it("never shows a minus on a value that rounds to zero", () => {
    expect(formatCompactNumber(-0, { locale: "en-US" })).toBe("0");
    expect(formatCompactNumber(-0.01, { locale: "en-US" })).toBe("0");
  });
});

describe("formatCompactNumber options", () => {
  // An aria-label read "1.5M" as "one point five em".
  it("spells the scale out with compactDisplay long", () => {
    expect(
      formatCompactNumber(1_500_000, { locale: "en-US", compactDisplay: "long" }),
    ).toBe("1.5 million");
    expect(
      formatCompactNumber(1_500_000, { locale: "en-US", compactDisplay: "short" }),
    ).toBe("1.5M");
  });

  it("localizes the long form", () => {
    const expected = new Intl.NumberFormat("de-DE", {
      notation: "compact",
      compactDisplay: "long",
      maximumFractionDigits: 1,
    }).format(1_500_000);
    expect(
      formatCompactNumber(1_500_000, { locale: "de-DE", compactDisplay: "long" }),
    ).toBe(expected);
  });

  it("tolerates null options", () => {
    expect(formatCompactNumber(1500, null)).toBe(formatCompactNumber(1500));
  });
});
