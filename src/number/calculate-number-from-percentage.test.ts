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

describe("calculateNumberFromPercentage exact decimals", () => {
  // (4.1 * 15) / 100 is 0.6149999999999999 in floats.
  it("gives the exact decimal product", () => {
    expect(calculateNumberFromPercentage(15, 4.1)).toBe(0.615);
    expect(calculateNumberFromPercentage(8.25, 19.99)).toBe(1.649175);
    expect(calculateNumberFromPercentage(7.5, 9.99)).toBe(0.74925);
    expect(calculateNumberFromPercentage(-15, 4.1)).toBe(-0.615);
  });

  it("keeps tiny and huge values in range", () => {
    expect(calculateNumberFromPercentage(50, 1e-7)).toBe(5e-8);
    expect(calculateNumberFromPercentage(10, 1e300)).toBe(1e299);
    expect(calculateNumberFromPercentage(10, Number.POSITIVE_INFINITY)).toBe(
      Number.POSITIVE_INFINITY,
    );
    expect(calculateNumberFromPercentage(Number.NaN, 100)).toBeNaN();
  });

  it("returns NaN for a missing percentage or total", () => {
    expect(calculateNumberFromPercentage(null as unknown as number, 100)).toBeNaN();
    expect(calculateNumberFromPercentage(10, undefined as unknown as number)).toBeNaN();
  });
});
