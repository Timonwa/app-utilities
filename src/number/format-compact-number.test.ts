import { describe, expect, it } from "vitest";
import { formatCompactNumber } from "./index.js";

describe("formatCompactNumber", () => {
  it("formats in compact notation via Intl", () => {
    expect(formatCompactNumber(1_500_000, "en-US")).toBe("1.5M");
    expect(formatCompactNumber(82_000, "en-US")).toBe("82K");
    expect(formatCompactNumber(Number.NaN, "en-US")).toBe("");
  });

  it("localizes instead of hardcoding English suffixes", () => {
    expect(formatCompactNumber(1_500_000, "ja-JP")).toBe("150万");
  });

  it("keeps small and negative values sensible", () => {
    expect(formatCompactNumber(950, "en-US")).toBe("950");
    expect(formatCompactNumber(-1500, "en-US")).toBe("-1.5K");
  });

  it("returns an empty string for missing and infinite values", () => {
    expect(formatCompactNumber(null, "en-US")).toBe("");
    expect(formatCompactNumber(undefined, "en-US")).toBe("");
    expect(formatCompactNumber(Number.POSITIVE_INFINITY, "en-US")).toBe("");
    expect(formatCompactNumber(Number.NEGATIVE_INFINITY, "en-US")).toBe("");
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatCompactNumber(1500, "en_US")).toBe(formatCompactNumber(1500));
  });
});

describe("formatCompactNumber negative zero", () => {
  it("never shows a minus on a value that rounds to zero", () => {
    expect(formatCompactNumber(-0, "en-US")).toBe("0");
    expect(formatCompactNumber(-0.01, "en-US")).toBe("0");
  });
});
