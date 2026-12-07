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

  it("falls back to the raw amount for an unknown currency", () => {
    expect(formatCompactCurrencyAmount(1500, "NOPE", { locale: "en-US" })).toBe("1500");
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
