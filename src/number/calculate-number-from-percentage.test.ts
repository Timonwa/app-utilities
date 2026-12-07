import { describe, expect, it } from "vitest";
import { calculateNumberFromPercentage } from "./index.js";

describe("calculateNumberFromPercentage", () => {
  it("returns the portion of the total the percentage names", () => {
    expect(calculateNumberFromPercentage(25, 100)).toBe(25);
    expect(calculateNumberFromPercentage(25, 80)).toBe(20);
    expect(calculateNumberFromPercentage(20, 500)).toBe(100);
  });

  it("handles zero percent and zero totals", () => {
    expect(calculateNumberFromPercentage(0, 100)).toBe(0);
    expect(calculateNumberFromPercentage(50, 0)).toBe(0);
  });

  it("handles fractional, over-100 and negative percentages", () => {
    expect(calculateNumberFromPercentage(12.5, 200)).toBe(25);
    expect(calculateNumberFromPercentage(150, 10)).toBe(15);
    expect(calculateNumberFromPercentage(-10, 50)).toBe(-5);
  });

  // (7 / 100) * 100 is 7.000000000000001; multiplying first keeps it whole.
  it("keeps whole results whole", () => {
    expect(calculateNumberFromPercentage(7, 100)).toBe(7);
    expect(calculateNumberFromPercentage(30, 1)).toBe(0.3);
    expect(calculateNumberFromPercentage(14, 50)).toBe(7);
  });

  it("propagates NaN", () => {
    expect(calculateNumberFromPercentage(Number.NaN, 100)).toBeNaN();
  });
});
