import { describe, expect, it } from "vitest";
import { formatBytes } from "./index.js";

describe("formatBytes", () => {
  it("picks the largest unit the value fits into", () => {
    expect(formatBytes(512)).toBe("512.00 B");
    expect(formatBytes(2048)).toBe("2.00 KB");
    expect(formatBytes(1_572_864)).toBe("1.50 MB");
    expect(formatBytes(1_073_741_824)).toBe("1.00 GB");
  });

  it("honours the decimals argument", () => {
    expect(formatBytes(1_572_864, 0)).toBe("2 MB");
  });

  // log(0) is -Infinity, so an unguarded implementation returns "NaN undefined".
  it("returns a zero size rather than NaN for 0 and negatives", () => {
    expect(formatBytes(0)).toBe("0.00 B");
    expect(formatBytes(-1)).toBe("0.00 B");
  });

  // An unknown size must not read as "0.00 B", which looks empty.
  it("returns an empty string for missing and non-finite sizes", () => {
    expect(formatBytes(null)).toBe("");
    expect(formatBytes(undefined)).toBe("");
    expect(formatBytes(Number.NaN)).toBe("");
    expect(formatBytes(Number.POSITIVE_INFINITY)).toBe("");
    expect(formatBytes(Number.NEGATIVE_INFINITY)).toBe("");
  });

  it("clamps out-of-range decimals instead of throwing", () => {
    expect(formatBytes(2048, 101)).toBe(`${(2).toFixed(100)} KB`);
    expect(formatBytes(2048, -1)).toBe("2 KB");
  });

  it("caps at the largest known unit instead of running off the end", () => {
    expect(formatBytes(1024 ** 6)).toBe("1024.00 PB");
  });
});

describe("formatBytes unit boundaries", () => {
  // log(0.5) / log(1024) is negative, which indexed past the unit list: "512.00 undefined".
  it("keeps a fraction of a byte in bytes", () => {
    expect(formatBytes(0.5)).toBe("0.50 B");
    expect(formatBytes(Number.MIN_VALUE)).toBe("0.00 B");
  });

  it("steps up a unit when rounding reaches 1024", () => {
    expect(formatBytes(1_048_575)).toBe("1.00 MB");
    expect(formatBytes(1023.996)).toBe("1.00 KB");
    expect(formatBytes(1023.994)).toBe("1023.99 B");
    expect(formatBytes(1_048_575, 0)).toBe("1 MB");
    expect(formatBytes(1024 ** 3 - 1)).toBe("1.00 GB");
  });

  it("switches unit exactly at each power of 1024", () => {
    expect(formatBytes(1023)).toBe("1023.00 B");
    expect(formatBytes(1024)).toBe("1.00 KB");
    expect(formatBytes(1024 ** 4)).toBe("1.00 TB");
    expect(formatBytes(1024 ** 5)).toBe("1.00 PB");
  });

  it("never steps past the largest unit", () => {
    expect(formatBytes(1024 ** 6 - 1)).toBe("1024.00 PB");
    expect(formatBytes(Number.MAX_VALUE)).toMatch(/^\d+\.00 PB$/);
  });
});

describe("formatBytes options", () => {
  it("formats the number with the locale's decimal mark", () => {
    expect(formatBytes(1_572_864, 2, { locale: "de-DE" })).toBe("1,50 MB");
    expect(formatBytes(-5, 2, { locale: "de-DE" })).toBe("0,00 B");
    expect(formatBytes(1_048_575, 2, { locale: "de-DE" })).toBe("1,00 MB");
  });

  it("renames units, keeping the default for any it leaves out", () => {
    const iec = { KB: "KiB", MB: "MiB", GB: "GiB" };
    expect(formatBytes(1_572_864, 2, { unitLabels: iec })).toBe("1.50 MiB");
    expect(formatBytes(512, 0, { unitLabels: iec })).toBe("512 B");
    const french = { B: "o", KB: "Ko", MB: "Mo" };
    expect(formatBytes(2048, 1, { locale: "fr-FR", unitLabels: french })).toBe("2,0 Ko");
    expect(formatBytes(0, 0, { unitLabels: french })).toBe("0 o");
  });

  it("ignores inherited keys in unitLabels", () => {
    const labels = Object.create({ KB: "inherited" }) as Record<string, string>;
    expect(formatBytes(2048, 0, { unitLabels: labels })).toBe("2 KB");
  });

  it("stays en-US with the default labels for null options", () => {
    expect(formatBytes(1_572_864, 2, null)).toBe("1.50 MB");
    expect(formatBytes(1_572_864, 2, { unitLabels: null })).toBe("1.50 MB");
  });

  it("returns an empty string for a missing size whatever the options", () => {
    expect(formatBytes(null, 2, { locale: "de-DE" })).toBe("");
  });
});
