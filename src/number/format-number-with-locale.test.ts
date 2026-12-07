import { describe, expect, it } from "vitest";
import { formatNumberWithLocale } from "./index.js";

describe("formatNumberWithLocale", () => {
  it("defaults to en-US grouping", () => {
    expect(formatNumberWithLocale(1_234_567.89)).toBe("1,234,567.89");
  });

  it("formats per the requested locale", () => {
    expect(formatNumberWithLocale(1_234_567.89, "de-DE")).toBe("1.234.567,89");
  });

  it("passes Intl options through", () => {
    expect(formatNumberWithLocale(0.5, "en-US", { style: "percent" })).toBe("50%");
  });

  it("returns an empty string for a non-number, as documented", () => {
    expect(formatNumberWithLocale("12" as unknown as number)).toBe("");
  });
});

describe("formatNumberWithLocale guards", () => {
  it("returns an empty string for missing and non-finite values", () => {
    expect(formatNumberWithLocale(null)).toBe("");
    expect(formatNumberWithLocale(undefined)).toBe("");
    expect(formatNumberWithLocale(Number.NaN, "en-US")).toBe("");
    expect(formatNumberWithLocale(Number.POSITIVE_INFINITY, "en-US")).toBe("");
    expect(formatNumberWithLocale(Number.NEGATIVE_INFINITY, "en-US")).toBe("");
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatNumberWithLocale(1234.5, "en_US")).toBe(
      new Intl.NumberFormat().format(1234.5),
    );
  });

  it("returns an empty string for options Intl rejects", () => {
    expect(formatNumberWithLocale(1.5, "en-US", { maximumFractionDigits: 101 })).toBe("");
  });
});
