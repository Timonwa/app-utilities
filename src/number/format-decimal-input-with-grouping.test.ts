import { describe, expect, it } from "vitest";
import { formatDecimalInputWithGrouping } from "./index.js";

describe("formatDecimalInputWithGrouping", () => {
  it("survives partial typing", () => {
    expect(formatDecimalInputWithGrouping("1234.5")).toBe("1,234.5");
    expect(formatDecimalInputWithGrouping("1234.")).toBe("1,234.");
  });

  it("accepts a number, as API-fed form values arrive", () => {
    expect(formatDecimalInputWithGrouping(1234567.8)).toBe("1,234,567.8");
  });

  it("keeps a bare leading decimal typable", () => {
    expect(formatDecimalInputWithGrouping(".5")).toBe(".5");
  });

  it("groups plain integers and passes empty through", () => {
    expect(formatDecimalInputWithGrouping("1234567")).toBe("1,234,567");
    expect(formatDecimalInputWithGrouping("")).toBe("");
  });
});

describe("formatDecimalInputWithGrouping digit strings", () => {
  // Reading the integer part through Number rounded it past 2^53.
  it("groups long digit strings without changing a digit", () => {
    expect(formatDecimalInputWithGrouping("12345678901234567890")).toBe(
      "12,345,678,901,234,567,890",
    );
    expect(formatDecimalInputWithGrouping("9007199254740993.123456789012345")).toBe(
      "9,007,199,254,740,993.123456789012345",
    );
  });

  it("regroups commas already in the value, as a controlled field re-renders it", () => {
    expect(formatDecimalInputWithGrouping("1,234")).toBe("1,234");
    expect(formatDecimalInputWithGrouping("1,2345")).toBe("12,345");
  });

  it("drops leading zeros but keeps one before the point", () => {
    expect(formatDecimalInputWithGrouping("007")).toBe("7");
    expect(formatDecimalInputWithGrouping("000.50")).toBe("0.50");
    expect(formatDecimalInputWithGrouping("0")).toBe("0");
  });

  it("keeps a lone point typable and the sign of a negative number", () => {
    expect(formatDecimalInputWithGrouping(".")).toBe(".");
    expect(formatDecimalInputWithGrouping(-1234.5)).toBe("-1,234.5");
    expect(formatDecimalInputWithGrouping("-1234")).toBe("-1,234");
  });

  it("writes every digit of a number String() would put in exponent notation", () => {
    expect(formatDecimalInputWithGrouping(1e21)).toBe("1,000,000,000,000,000,000,000");
    expect(formatDecimalInputWithGrouping(1e-7)).toBe("0.0000001");
  });
});

describe("formatDecimalInputWithGrouping guards", () => {
  it("returns an empty string for input with no digits", () => {
    expect(formatDecimalInputWithGrouping(null)).toBe("");
    expect(formatDecimalInputWithGrouping(undefined)).toBe("");
    expect(formatDecimalInputWithGrouping("abc")).toBe("");
    expect(formatDecimalInputWithGrouping("NaN")).toBe("");
    expect(formatDecimalInputWithGrouping("-")).toBe("");
    expect(formatDecimalInputWithGrouping(Number.NaN)).toBe("");
    expect(formatDecimalInputWithGrouping(Number.POSITIVE_INFINITY)).toBe("");
  });

  it("returns an empty string for anything but digits, one point and a sign", () => {
    expect(formatDecimalInputWithGrouping("1.2.3")).toBe("");
    expect(formatDecimalInputWithGrouping("12a3")).toBe("");
    expect(formatDecimalInputWithGrouping("1-2")).toBe("");
  });

  it("stays linear on a 200 000-digit input", () => {
    const grouped = formatDecimalInputWithGrouping("1".repeat(200_000));
    expect(grouped.replaceAll(",", "")).toBe("1".repeat(200_000));
    expect(formatDecimalInputWithGrouping(`${"1".repeat(200_000)}x`)).toBe("");
  });
});

// Intl's marks with Latin digits, so the expectations come from the engine, not pinned bytes.
function readMarks(locale: string): { group: string; decimal: string } {
  const parts = new Intl.NumberFormat(locale, { numberingSystem: "latn" }).formatToParts(
    12345.5,
  );
  return {
    group: parts.find((part) => part.type === "group")?.value ?? "",
    decimal: parts.find((part) => part.type === "decimal")?.value ?? ".",
  };
}

describe("formatDecimalInputWithGrouping locales", () => {
  // "1234,5" became "12,345": a German decimal comma read as a thousands comma.
  it("reads and writes the locale's decimal and group marks", () => {
    expect(formatDecimalInputWithGrouping("1234,5", { locale: "de-DE" })).toBe("1.234,5");
    expect(formatDecimalInputWithGrouping("1.234.567,8", { locale: "de-DE" })).toBe(
      "1.234.567,8",
    );
    expect(formatDecimalInputWithGrouping("1234,", { locale: "de-DE" })).toBe("1.234,");
    expect(formatDecimalInputWithGrouping(",5", { locale: "de-DE" })).toBe(",5");
    expect(formatDecimalInputWithGrouping(",", { locale: "de-DE" })).toBe(",");
  });

  it("keeps the en-US reading by default", () => {
    expect(formatDecimalInputWithGrouping("1234,5")).toBe("12,345");
    expect(formatDecimalInputWithGrouping("1234,5", null)).toBe("12,345");
  });

  it("follows the locale's grouping sizes", () => {
    expect(formatDecimalInputWithGrouping("1234567", { locale: "en-IN" })).toBe(
      "12,34,567",
    );
    expect(formatDecimalInputWithGrouping("1234567.89", { locale: "en-IN" })).toBe(
      "12,34,567.89",
    );
    // es leaves four digits ungrouped and groups five.
    expect(formatDecimalInputWithGrouping("1234", { locale: "es-ES" })).toBe("1234");
    expect(formatDecimalInputWithGrouping("12345", { locale: "es-ES" })).toBe("12.345");
  });

  it("drops a typed space where the group mark is a space", () => {
    const { group, decimal } = readMarks("fr-FR");
    expect(formatDecimalInputWithGrouping("1 234 567,5", { locale: "fr-FR" })).toBe(
      `1${group}234${group}567${decimal}5`,
    );
    expect(formatDecimalInputWithGrouping("1234567.5", { locale: "fr-FR" })).toBe(
      `1${group}234${group}567${decimal}5`,
    );
  });

  it("drops either apostrophe where the group mark is one", () => {
    const { group } = readMarks("de-CH");
    expect(formatDecimalInputWithGrouping("1'234’567.5", { locale: "de-CH" })).toBe(
      `1${group}234${group}567.5`,
    );
  });

  it("writes Latin digits with Latin-digit marks for a locale with native digits", () => {
    const { group, decimal } = readMarks("ar-EG");
    expect(formatDecimalInputWithGrouping("1234.5", { locale: "ar-EG" })).toBe(
      `1${group}234${decimal}5`,
    );
  });

  it("formats a number input with the locale's marks", () => {
    expect(formatDecimalInputWithGrouping(1234567.8, { locale: "de-DE" })).toBe(
      "1.234.567,8",
    );
    expect(formatDecimalInputWithGrouping(-1234.5, { locale: "en-IN" })).toBe("-1,234.5");
  });

  it("returns an empty string for two decimal marks or an invalid character", () => {
    expect(formatDecimalInputWithGrouping("1,2,3", { locale: "de-DE" })).toBe("");
    expect(formatDecimalInputWithGrouping("1,5.3", { locale: "fr-FR" })).toBe("");
    expect(formatDecimalInputWithGrouping("12a3", { locale: "de-DE" })).toBe("");
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatDecimalInputWithGrouping("1234", { locale: "en_US" })).toBe(
      formatDecimalInputWithGrouping("1234", {
        locale: new Intl.NumberFormat().resolvedOptions().locale,
      }),
    );
  });

  it("stays linear on a 200 000-digit input with a locale", () => {
    const grouped = formatDecimalInputWithGrouping("1".repeat(200_000), {
      locale: "en-IN",
    });
    expect(grouped.replaceAll(",", "")).toBe("1".repeat(200_000));
    expect(grouped.endsWith(",11,11,111")).toBe(true);
  });
});
