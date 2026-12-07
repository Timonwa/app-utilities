import { describe, expect, it } from "vitest";
import { getStoragePercent } from "./index.js";

describe("getStoragePercent", () => {
  it("reports whole percentages", () => {
    expect(getStoragePercent(512, 1024)).toBe(50);
    expect(getStoragePercent(1024, 1024)).toBe(100);
  });

  // "No quota" is not "completely full", and it must not divide by zero either.
  it("reads a missing or invalid limit as 0%", () => {
    expect(getStoragePercent(512, 0)).toBe(0);
    expect(getStoragePercent(512, -1)).toBe(0);
    expect(getStoragePercent(Number.NaN, 1024)).toBe(0);
    expect(getStoragePercent(512, Number.POSITIVE_INFINITY)).toBe(0);
    expect(getStoragePercent(null, 1024)).toBe(0);
    expect(getStoragePercent(512, undefined)).toBe(0);
  });

  it("rounds to the nearest whole percent", () => {
    expect(getStoragePercent(1, 3)).toBe(33);
    expect(getStoragePercent(2, 3)).toBe(67);
  });

  it("can exceed 100 when over quota", () => {
    expect(getStoragePercent(2048, 1024)).toBe(200);
  });
});

describe("getStoragePercent decimals", () => {
  // At whole-percent precision 999 of 1000 reads as full; decimals show the difference.
  it("rounds to whole percent by default, half away from zero", () => {
    expect(getStoragePercent(999, 1000)).toBe(100);
    expect(getStoragePercent(5, 1000)).toBe(1);
    expect(getStoragePercent(1, 8)).toBe(13);
  });

  it("takes the decimals as an option", () => {
    expect(getStoragePercent(999, 1000, { decimals: 1 })).toBe(99.9);
    expect(getStoragePercent(1, 3, { decimals: 2 })).toBe(33.33);
    expect(getStoragePercent(1, 3, null)).toBe(33);
  });

  it("clamps the decimals to 0–100", () => {
    expect(getStoragePercent(1, 3, { decimals: -2 })).toBe(33);
    expect(getStoragePercent(1, 3, { decimals: Number.NaN })).toBe(33);
  });

  it("never returns negative zero", () => {
    expect(Object.is(getStoragePercent(-1, 1000), 0)).toBe(true);
  });
});
