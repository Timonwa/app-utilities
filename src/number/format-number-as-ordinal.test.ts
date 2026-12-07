import { afterEach, describe, expect, it, vi } from "vitest";
import { formatNumberAsOrdinal } from "./index.js";

describe("formatNumberAsOrdinal", () => {
  it("handles the teens, which naive %10 gets wrong", () => {
    expect(formatNumberAsOrdinal(1)).toBe("1st");
    expect(formatNumberAsOrdinal(2)).toBe("2nd");
    expect(formatNumberAsOrdinal(11)).toBe("11th");
    expect(formatNumberAsOrdinal(13)).toBe("13th");
    expect(formatNumberAsOrdinal(22)).toBe("22nd");
    expect(formatNumberAsOrdinal(101)).toBe("101st");
  });

  it("keeps the teens as th through the hundreds", () => {
    expect(formatNumberAsOrdinal(111)).toBe("111th");
    expect(formatNumberAsOrdinal(112)).toBe("112th");
    expect(formatNumberAsOrdinal(113)).toBe("113th");
  });

  it("covers rd and zero", () => {
    expect(formatNumberAsOrdinal(3)).toBe("3rd");
    expect(formatNumberAsOrdinal(23)).toBe("23rd");
    expect(formatNumberAsOrdinal(0)).toBe("0th");
  });
});

describe("formatNumberAsOrdinal edges", () => {
  it("takes the suffix from the absolute value of a negative", () => {
    expect(formatNumberAsOrdinal(-1)).toBe("-1st");
    expect(formatNumberAsOrdinal(-2)).toBe("-2nd");
    expect(formatNumberAsOrdinal(-11)).toBe("-11th");
    expect(formatNumberAsOrdinal(-23)).toBe("-23rd");
    expect(formatNumberAsOrdinal(-112)).toBe("-112th");
  });

  it("returns an empty string for fractions, NaN, infinities and missing values", () => {
    expect(formatNumberAsOrdinal(1.5)).toBe("");
    expect(formatNumberAsOrdinal(Number.NaN)).toBe("");
    expect(formatNumberAsOrdinal(Number.POSITIVE_INFINITY)).toBe("");
    expect(formatNumberAsOrdinal(Number.NEGATIVE_INFINITY)).toBe("");
    expect(formatNumberAsOrdinal(null)).toBe("");
    expect(formatNumberAsOrdinal(undefined)).toBe("");
  });

  it("writes every digit of a huge integer instead of exponent notation", () => {
    expect(formatNumberAsOrdinal(1e21)).toBe("1000000000000000000000th");
    expect(formatNumberAsOrdinal(-0)).toBe("0th");
  });
});

describe("formatNumberAsOrdinal locales", () => {
  // "22nd" under fr: English suffixes on a French page.
  it("gives the bare localized number for a non-English locale without suffixes", () => {
    expect(formatNumberAsOrdinal(22, { locale: "fr" })).toBe("22");
    expect(formatNumberAsOrdinal(1, { locale: "de-DE" })).toBe("1");
  });

  it("picks the caller's suffix by the locale's ordinal category", () => {
    const french = { one: "er", other: "e" };
    expect(formatNumberAsOrdinal(1, { locale: "fr", suffixes: french })).toBe("1er");
    expect(formatNumberAsOrdinal(2, { locale: "fr", suffixes: french })).toBe("2e");
    expect(formatNumberAsOrdinal(22, { locale: "fr", suffixes: french })).toBe("22e");
    expect(formatNumberAsOrdinal(3, { locale: "de-DE", suffixes: { other: "." } })).toBe(
      "3.",
    );
  });

  it("falls back to the other suffix, then to none", () => {
    expect(formatNumberAsOrdinal(1, { locale: "en-US", suffixes: { other: "#" } })).toBe(
      "1#",
    );
    expect(formatNumberAsOrdinal(1, { locale: "en-US", suffixes: {} })).toBe("1");
  });

  it("keeps English suffixes for every English locale", () => {
    expect(formatNumberAsOrdinal(22, { locale: "en-GB" })).toBe("22nd");
    expect(formatNumberAsOrdinal(103, { locale: "en-IN" })).toBe("103rd");
    expect(formatNumberAsOrdinal(22, null)).toBe("22nd");
  });

  it("writes the number with the locale's digits", () => {
    const expected = new Intl.NumberFormat("ar-EG", { useGrouping: false }).format(3);
    expect(formatNumberAsOrdinal(3, { locale: "ar-EG", suffixes: { other: "." } })).toBe(
      `${expected}.`,
    );
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatNumberAsOrdinal(2, { locale: "en_US" })).toBe(
      formatNumberAsOrdinal(2, {
        locale: new Intl.PluralRules().resolvedOptions().locale,
      }),
    );
  });
});

// Intl's members are non-enumerable, so a spread would copy none; copy the descriptors.
function stubIntlWithout(...members: string[]): void {
  const partial: Record<string, unknown> = Object.create(
    Object.getPrototypeOf(Intl),
    Object.getOwnPropertyDescriptors(Intl),
  );
  for (const member of members) delete partial[member];
  vi.stubGlobal("Intl", partial);
}

describe("formatNumberAsOrdinal without Intl.PluralRules", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // Hermes, React Native's engine, ships without Intl.PluralRules.
  it("uses the English rule for the category", () => {
    stubIntlWithout("PluralRules");
    expect(Intl.PluralRules).toBeUndefined();
    expect(typeof Intl.NumberFormat).toBe("function");
    expect(formatNumberAsOrdinal(22)).toBe("22nd");
    expect(formatNumberAsOrdinal(-11)).toBe("-11th");
    expect(formatNumberAsOrdinal(113)).toBe("113th");
    expect(formatNumberAsOrdinal(1e21)).toBe("1000000000000000000000th");
    expect(
      formatNumberAsOrdinal(3, { locale: "fr", suffixes: { few: "!", other: "e" } }),
    ).toBe("3!");
  });

  it("still gives the bare number for a non-English locale without suffixes", () => {
    stubIntlWithout("PluralRules");
    expect(typeof Intl.NumberFormat).toBe("function");
    expect(formatNumberAsOrdinal(3, { locale: "fr" })).toBe("3");
  });
});
