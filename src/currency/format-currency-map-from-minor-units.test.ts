import { describe, expect, it } from "vitest";
import { formatCurrencyMapFromMinorUnits } from "./index.js";

describe("formatCurrencyMapFromMinorUnits", () => {
  it("formats a money map sorted descending, zeros dropped", () => {
    const lines = formatCurrencyMapFromMinorUnits(
      { USD: 4500, NGN: 12_000_000, EUR: 0 },
      { locale: "en-US" },
    );
    expect(lines).toHaveLength(2);
    expect(lines[0]).toContain("120,000");
    expect(lines[1]).toContain("45.00");
  });

  it("keeps zero lines when hideZero is off", () => {
    const lines = formatCurrencyMapFromMinorUnits(
      { USD: 4500, EUR: 0 },
      { locale: "en-US", hideZero: false },
    );
    expect(lines).toHaveLength(2);
    expect(lines[1]).toContain("0.00");
  });

  it("returns an empty list for an empty map", () => {
    expect(formatCurrencyMapFromMinorUnits({})).toEqual([]);
  });
});

describe("formatCurrencyMapFromMinorUnits docblock example", () => {
  it("holds with the explicit locale it shows", () => {
    expect(
      formatCurrencyMapFromMinorUnits(
        { NGN: 12_000_000, USD: 4500 },
        { locale: "en-NG" },
      ),
    ).toEqual(["₦120,000.00", "US$45.00"]);
  });
});

describe("formatCurrencyMapFromMinorUnits edges", () => {
  // `amount > 0` hid a refund-heavy currency's negative total.
  it("keeps negative totals under hideZero", () => {
    expect(
      formatCurrencyMapFromMinorUnits({ USD: -4500, NGN: 0 }, { locale: "en-US" }),
    ).toEqual(["-$45.00"]);
  });

  // Raw minor units put $45 (4500 cents) above ¥1,000 (1000 yen).
  it("sorts by main-unit amount across currencies with different exponents", () => {
    expect(
      formatCurrencyMapFromMinorUnits(
        { USD: 4500, JPY: 1000, KWD: 50_000 },
        { locale: "en-US" },
      ),
    ).toEqual(["¥1,000", "KWD\u00a050.000", "$45.00"]);
  });

  it("hides zero, negative zero and non-finite totals by default", () => {
    expect(
      formatCurrencyMapFromMinorUnits(
        { USD: 100, EUR: -0, GBP: Number.NaN, NGN: Number.POSITIVE_INFINITY },
        { locale: "en-US" },
      ),
    ).toEqual(["$1.00"]);
  });

  // An unknown total showed as an empty string beside the real ones.
  it("drops non-finite totals when hideZero is off", () => {
    expect(
      formatCurrencyMapFromMinorUnits(
        { GBP: Number.NaN, USD: 100, EUR: 200 },
        { locale: "en-US", hideZero: false },
      ),
    ).toEqual(["€2.00", "$1.00"]);
    expect(
      formatCurrencyMapFromMinorUnits(
        { USD: Number.NaN, EUR: 0, GBP: Number.POSITIVE_INFINITY },
        { locale: "en-US", hideZero: false },
      ),
    ).toEqual(["€0.00"]);
  });

  // { constructor: 1 } gave ["1"], a bare minor-unit amount.
  it("drops codes Intl rejects instead of showing bare minor units", () => {
    expect(
      formatCurrencyMapFromMinorUnits({ constructor: 1 }, { locale: "en-US" }),
    ).toEqual([]);
    expect(
      formatCurrencyMapFromMinorUnits(
        { NOPE: 500, USD: 100, "": 300 },
        { locale: "en-US", hideZero: false },
      ),
    ).toEqual(["$1.00"]);
  });

  it("reads null values and null options as empty", () => {
    expect(formatCurrencyMapFromMinorUnits(null)).toEqual([]);
    expect(formatCurrencyMapFromMinorUnits(undefined)).toEqual([]);
    expect(formatCurrencyMapFromMinorUnits({ USD: 100 }, null)).toEqual(
      formatCurrencyMapFromMinorUnits({ USD: 100 }),
    );
  });
});
