import { describe, expect, it } from "vitest";
import { sanitizeDecimalInput } from "./index.js";

describe("sanitizeDecimalInput", () => {
  it("strips everything but digits and one decimal point", () => {
    expect(sanitizeDecimalInput("$1,2.3.4")).toBe("12.34");
    expect(sanitizeDecimalInput("abc123def")).toBe("123");
  });

  it("keeps only the first decimal point", () => {
    expect(sanitizeDecimalInput("1.2.3")).toBe("1.23");
  });

  it("passes clean input through unchanged", () => {
    expect(sanitizeDecimalInput("12.34")).toBe("12.34");
    expect(sanitizeDecimalInput("0")).toBe("0");
  });

  it("returns an empty string when nothing numeric survives", () => {
    expect(sanitizeDecimalInput("")).toBe("");
    expect(sanitizeDecimalInput("abc-!")).toBe("");
  });

  it("keeps a leading or lone decimal point", () => {
    expect(sanitizeDecimalInput(".5")).toBe(".5");
    expect(sanitizeDecimalInput(".")).toBe(".");
  });
});

describe("sanitizeDecimalInput guards", () => {
  it("reads null and undefined as empty", () => {
    expect(sanitizeDecimalInput(null)).toBe("");
    expect(sanitizeDecimalInput(undefined)).toBe("");
  });

  it("handles unicode digits and a 200 000-character input", () => {
    expect(sanitizeDecimalInput("١٢٣ 12")).toBe("12");
    expect(sanitizeDecimalInput("a1".repeat(100_000))).toBe("1".repeat(100_000));
  });
});

describe("sanitizeDecimalInput locales", () => {
  // "1234,5" became "12345": a German decimal comma was stripped as noise.
  it("keeps the locale's decimal mark and drops its group marks", () => {
    expect(sanitizeDecimalInput("1234,5", { locale: "de-DE" })).toBe("1234,5");
    expect(sanitizeDecimalInput("1.234.567,8", { locale: "de-DE" })).toBe("1234567,8");
    expect(sanitizeDecimalInput("1,2,3", { locale: "de-DE" })).toBe("1,23");
  });

  it("reads a dot as the decimal mark where it isn't the group mark", () => {
    expect(sanitizeDecimalInput("1 234.5", { locale: "fr-FR" })).toBe("1234,5");
    expect(sanitizeDecimalInput("1.5,3", { locale: "fr-FR" })).toBe("1,53");
  });

  it("keeps the en-US reading by default and for null options", () => {
    expect(sanitizeDecimalInput("1234,5")).toBe("12345");
    expect(sanitizeDecimalInput("1,234.5", null)).toBe("1234.5");
  });

  it("stays linear on a 200 000-character input with a locale", () => {
    expect(sanitizeDecimalInput("a1".repeat(100_000), { locale: "de-DE" })).toBe(
      "1".repeat(100_000),
    );
  });
});
