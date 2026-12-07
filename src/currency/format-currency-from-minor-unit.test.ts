import { describe, expect, it } from "vitest";
import { formatCurrencyFromMinorUnit } from "./index.js";

describe("formatCurrencyFromMinorUnit", () => {
  it("formats minor units with the right divisor per currency", () => {
    expect(formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" })).toBe(
      "₦1,234.50",
    );
    expect(formatCurrencyFromMinorUnit(500, "JPY", { locale: "ja-JP" })).toBe("￥500");
  });

  it("divides by 1000 for three-digit currencies", () => {
    // The space Intl emits between code and number is a non-breaking one.
    expect(formatCurrencyFromMinorUnit(1500, "KWD", { locale: "en-US" })).toBe(
      "KWD\u00a01.500",
    );
  });

  it("accepts bigint amounts and keeps the sign", () => {
    expect(formatCurrencyFromMinorUnit(123450n, "NGN", { locale: "en-NG" })).toBe(
      "₦1,234.50",
    );
    expect(formatCurrencyFromMinorUnit(-123450, "NGN", { locale: "en-NG" })).toBe(
      "-₦1,234.50",
    );
  });

  // The bare minor units ("1050" for $10.50) read as an amount 100 times too large.
  it("returns an empty string for a missing currency or one Intl rejects", () => {
    expect(formatCurrencyFromMinorUnit(500, "NOPE", { locale: "en-US" })).toBe("");
    expect(formatCurrencyFromMinorUnit(1050, "", { locale: "en-US" })).toBe("");
    expect(formatCurrencyFromMinorUnit(1050, null, { locale: "en-US" })).toBe("");
    expect(formatCurrencyFromMinorUnit(1050, undefined, { locale: "en-US" })).toBe("");
    expect(formatCurrencyFromMinorUnit(1050, "constructor", { locale: "en-US" })).toBe(
      "",
    );
  });
});

describe("formatCurrencyFromMinorUnit with ISO 4217 minor units", () => {
  // Intl's display digits for HUF and IDR are 0, which used to make the divisor 1.
  it("divides by the ISO minor unit and keeps Intl's display digits", () => {
    expect(formatCurrencyFromMinorUnit(100_000, "HUF", { locale: "en-US" })).toBe(
      "HUF\u00a01,000",
    );
    expect(formatCurrencyFromMinorUnit(12_345, "HUF", { locale: "en-US" })).toBe(
      "HUF\u00a0123",
    );
    expect(formatCurrencyFromMinorUnit(150_000, "IDR", { locale: "en-US" })).toBe(
      "IDR\u00a01,500",
    );
    expect(formatCurrencyFromMinorUnit(1_000_000, "iqd", { locale: "en-US" })).toBe(
      "IQD\u00a01,000",
    );
  });
});

describe("formatCurrencyFromMinorUnit guards", () => {
  // A missing price must not read as "$0.00", which looks free.
  it("returns an empty string for missing and non-finite amounts", () => {
    expect(formatCurrencyFromMinorUnit(null, "USD", { locale: "en-US" })).toBe("");
    expect(formatCurrencyFromMinorUnit(undefined, "USD", { locale: "en-US" })).toBe("");
    expect(formatCurrencyFromMinorUnit(Number.NaN, "USD", { locale: "en-US" })).toBe("");
    expect(
      formatCurrencyFromMinorUnit(Number.POSITIVE_INFINITY, "USD", { locale: "en-US" }),
    ).toBe("");
    expect(
      formatCurrencyFromMinorUnit(Number.NEGATIVE_INFINITY, "USD", { locale: "en-US" }),
    ).toBe("");
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatCurrencyFromMinorUnit(1250, "USD", { locale: "en_US" })).toBe(
      formatCurrencyFromMinorUnit(1250, "USD"),
    );
  });

  it("tolerates null options", () => {
    expect(formatCurrencyFromMinorUnit(1250, "USD", null)).toBe(
      formatCurrencyFromMinorUnit(1250, "USD"),
    );
  });
});

describe("formatCurrencyFromMinorUnit with bigint past 2^53", () => {
  // Number(9007199254740993n) is 9007199254740992, so the last cent was lost.
  it("formats every digit exactly", () => {
    expect(
      formatCurrencyFromMinorUnit(9_007_199_254_740_993n, "USD", { locale: "en-US" }),
    ).toBe("$90,071,992,547,409.93");
    expect(
      formatCurrencyFromMinorUnit(123_456_789_012_345_678_901n, "USD", {
        locale: "en-US",
      }),
    ).toBe("$1,234,567,890,123,456,789.01");
    expect(
      formatCurrencyFromMinorUnit(9_007_199_254_740_993n, "JPY", { locale: "en-US" }),
    ).toBe("¥9,007,199,254,740,993");
  });

  it("keeps the sign and pads small amounts", () => {
    expect(
      formatCurrencyFromMinorUnit(-9_007_199_254_740_993n, "USD", { locale: "en-US" }),
    ).toBe("-$90,071,992,547,409.93");
    expect(formatCurrencyFromMinorUnit(-5n, "USD", { locale: "en-US" })).toBe("-$0.05");
    expect(formatCurrencyFromMinorUnit(0n, "USD", { locale: "en-US" })).toBe("$0.00");
    expect(formatCurrencyFromMinorUnit(1n, "KWD", { locale: "en-US" })).toBe(
      "KWD\u00a00.001",
    );
  });

  it("matches the number path where a number is exact", () => {
    expect(formatCurrencyFromMinorUnit(12_345n, "HUF", { locale: "en-US" })).toBe(
      formatCurrencyFromMinorUnit(12_345, "HUF", { locale: "en-US" }),
    );
    expect(formatCurrencyFromMinorUnit(-123_450n, "NGN", { locale: "en-NG" })).toBe(
      "-₦1,234.50",
    );
  });

  it("returns an empty string for an unknown currency", () => {
    expect(formatCurrencyFromMinorUnit(9_007_199_254_740_993n, "NOPE")).toBe("");
  });
});

describe("formatCurrencyFromMinorUnit with large numbers", () => {
  // 9007199254740991 / 100 rounds to a double that Intl showed as ...409.90.
  it("formats every digit of a whole-number amount exactly", () => {
    expect(
      formatCurrencyFromMinorUnit(9_007_199_254_740_991, "USD", { locale: "en-US" }),
    ).toBe("$90,071,992,547,409.91");
    expect(
      formatCurrencyFromMinorUnit(-9_007_199_254_740_991, "USD", { locale: "en-US" }),
    ).toBe("-$90,071,992,547,409.91");
    expect(formatCurrencyFromMinorUnit(1e21, "USD", { locale: "en-US" })).toBe(
      "$10,000,000,000,000,000,000.00",
    );
  });

  it("matches the bigint path for the same amount", () => {
    expect(
      formatCurrencyFromMinorUnit(9_007_199_254_740_991, "KWD", { locale: "en-US" }),
    ).toBe(
      formatCurrencyFromMinorUnit(9_007_199_254_740_991n, "KWD", { locale: "en-US" }),
    );
  });

  it("moves the point exactly for a fractional minor amount", () => {
    expect(formatCurrencyFromMinorUnit(12.5, "USD", { locale: "en-US" })).toBe("$0.13");
    expect(formatCurrencyFromMinorUnit(100.5, "USD", { locale: "en-US" })).toBe("$1.01");
  });
});

describe("formatCurrencyFromMinorUnit negative zero", () => {
  // -0 cents showed as "-$0.00", and -49 fillér as "-HUF 0".
  it("never shows a minus on an amount that displays as zero", () => {
    expect(formatCurrencyFromMinorUnit(-0, "USD", { locale: "en-US" })).toBe("$0.00");
    expect(formatCurrencyFromMinorUnit(-0.4, "USD", { locale: "en-US" })).toBe("$0.00");
    expect(formatCurrencyFromMinorUnit(-49, "HUF", { locale: "en-US" })).toBe(
      "HUF\u00a00",
    );
    expect(formatCurrencyFromMinorUnit(-1, "USD", { locale: "en-US" })).toBe("-$0.01");
  });
});
