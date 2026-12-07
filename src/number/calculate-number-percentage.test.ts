import { describe, expect, it } from "vitest";
import { calculateNumberPercentage } from "./index.js";

describe("calculateNumberPercentage", () => {
  it("returns the percentage a value is of a total", () => {
    expect(calculateNumberPercentage(50, 200)).toBe(25);
    expect(calculateNumberPercentage(150, 100)).toBe(150);
  });

  it("rounds to two decimals by default", () => {
    expect(calculateNumberPercentage(1, 3)).toBe(33.33);
    expect(calculateNumberPercentage(2, 3)).toBe(66.67);
  });

  it("takes the decimals as an option", () => {
    expect(calculateNumberPercentage(1, 3, { decimals: 0 })).toBe(33);
    expect(calculateNumberPercentage(1, 3, { decimals: 1 })).toBe(33.3);
    expect(calculateNumberPercentage(1, 3, null)).toBe(33.33);
  });

  it("rounds half away from zero", () => {
    expect(calculateNumberPercentage(1, 8, { decimals: 1 })).toBe(12.5);
    expect(calculateNumberPercentage(1, 8, { decimals: 0 })).toBe(13);
    expect(calculateNumberPercentage(-1, 8, { decimals: 0 })).toBe(-13);
  });

  it("returns 0 for a zero total rather than dividing by it", () => {
    expect(calculateNumberPercentage(1, 0)).toBe(0);
    expect(calculateNumberPercentage(0, 0)).toBe(0);
  });

  it("returns NaN for non-finite inputs and decimals", () => {
    expect(calculateNumberPercentage(Number.NaN, 100)).toBeNaN();
    expect(calculateNumberPercentage(1, Number.POSITIVE_INFINITY)).toBeNaN();
    expect(calculateNumberPercentage(1, 3, { decimals: Number.NaN })).toBeNaN();
  });
});
