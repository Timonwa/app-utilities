import { describe, expect, it } from "vitest";
import { formatCompactCurrencyAmount } from "./index.js";

describe("formatCompactCurrencyAmount", () => {
  it("formats compact main-unit amounts", () => {
    expect(formatCompactCurrencyAmount(1_500_000, "NGN", { locale: "en-NG" })).toContain(
      "1.5M",
    );
  });

  it("picks the compact unit by magnitude", () => {
    expect(formatCompactCurrencyAmount(2300, "USD", { locale: "en-US" })).toBe("$2.3K");
    expect(formatCompactCurrencyAmount(950, "USD", { locale: "en-US" })).toBe("$950");
  });

  // The bare "1500" read as a price in an unknown unit.
  it("returns an empty string for a missing currency or one Intl rejects", () => {
    expect(formatCompactCurrencyAmount(1500, "NOPE", { locale: "en-US" })).toBe("");
    expect(formatCompactCurrencyAmount(1500, "", { locale: "en-US" })).toBe("");
    expect(formatCompactCurrencyAmount(1500, null, { locale: "en-US" })).toBe("");
    expect(formatCompactCurrencyAmount(1500, undefined, { locale: "en-US" })).toBe("");
  });
});

describe("formatCompactCurrencyAmount compactDisplay", () => {
  it("spells out the scale and the currency when long, for an aria-label", () => {
    expect(
      formatCompactCurrencyAmount(1_500_000, "USD", {
        locale: "en-US",
        compactDisplay: "long",
      }),
    ).toBe("1.5 million US dollars");
  });

  it("stays short by default and for an unknown value", () => {
    const short = formatCompactCurrencyAmount(1_500_000, "USD", { locale: "en-US" });
    expect(short).toBe("$1.5M");
    expect(
      formatCompactCurrencyAmount(1_500_000, "USD", {
        locale: "en-US",
        compactDisplay: "short",
      }),
    ).toBe(short);
  });

  it("localizes the long form", () => {
    const expected = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
      currencyDisplay: "name",
      notation: "compact",
      compactDisplay: "long",
      minimumFractionDigits: 0,
      maximumFractionDigits: 1,
    }).format(1_500_000);
    expect(
      formatCompactCurrencyAmount(1_500_000, "EUR", {
        locale: "de-DE",
        compactDisplay: "long",
      }),
    ).toBe(expected);
  });
});

describe("formatCompactCurrencyAmount guards", () => {
  it("returns an empty string for missing and non-finite amounts", () => {
    expect(formatCompactCurrencyAmount(null, "USD", { locale: "en-US" })).toBe("");
    expect(formatCompactCurrencyAmount(undefined, "USD", { locale: "en-US" })).toBe("");
    expect(formatCompactCurrencyAmount(Number.NaN, "USD", { locale: "en-US" })).toBe("");
    expect(
      formatCompactCurrencyAmount(Number.POSITIVE_INFINITY, "USD", { locale: "en-US" }),
    ).toBe("");
    expect(
      formatCompactCurrencyAmount(Number.NEGATIVE_INFINITY, "USD", { locale: "en-US" }),
    ).toBe("");
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatCompactCurrencyAmount(2300, "USD", { locale: "en_US" })).toBe(
      formatCompactCurrencyAmount(2300, "USD"),
    );
  });
});

describe("formatCompactCurrencyAmount negative zero", () => {
  it("never shows a minus on an amount that rounds to zero", () => {
    expect(formatCompactCurrencyAmount(-0, "USD", { locale: "en-US" })).toBe("$0");
    expect(formatCompactCurrencyAmount(-0.01, "USD", { locale: "en-US" })).toBe("$0");
  });
});
