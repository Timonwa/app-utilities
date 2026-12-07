import { afterEach, describe, expect, it, vi } from "vitest";
import { getRandomNumberBetween } from "./index.js";

describe("generators", () => {
  it("random number stays in its inclusive range", () => {
    for (let i = 0; i < 50; i++) {
      const n = getRandomNumberBetween(1, 6);
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(6);
      expect(Number.isInteger(n)).toBe(true);
    }
  });

  it("collapses to the single value when min equals max", () => {
    expect(getRandomNumberBetween(7, 7)).toBe(7);
  });

  it("works across negative ranges", () => {
    for (let i = 0; i < 20; i++) {
      const n = getRandomNumberBetween(-6, -1);
      expect(n).toBeGreaterThanOrEqual(-6);
      expect(n).toBeLessThanOrEqual(-1);
    }
  });
});

describe("bounds", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  const LARGEST_RANDOM = 0.999_999_999;

  it("covers both ends of the range exactly", () => {
    vi.spyOn(Math, "random").mockReturnValueOnce(0).mockReturnValueOnce(LARGEST_RANDOM);
    expect(getRandomNumberBetween(1, 6)).toBe(1);
    expect(getRandomNumberBetween(1, 6)).toBe(6);
  });

  it("keeps fractional bounds inside the range by rounding them inwards", () => {
    vi.spyOn(Math, "random").mockReturnValueOnce(LARGEST_RANDOM).mockReturnValueOnce(0);
    expect(getRandomNumberBetween(1.5, 3)).toBe(3);
    expect(getRandomNumberBetween(1.5, 3)).toBe(2);
  });

  it("swaps inverted bounds without skipping a value", () => {
    vi.spyOn(Math, "random").mockReturnValueOnce(0).mockReturnValueOnce(LARGEST_RANDOM);
    expect(getRandomNumberBetween(6, 1)).toBe(1);
    expect(getRandomNumberBetween(6, 1)).toBe(6);
  });

  it("returns NaN for non-finite bounds or a range with no integer in it", () => {
    expect(getRandomNumberBetween(Number.NaN, 5)).toBeNaN();
    expect(getRandomNumberBetween(1, Number.POSITIVE_INFINITY)).toBeNaN();
    expect(getRandomNumberBetween(null as never, 5)).toBeNaN();
    expect(getRandomNumberBetween(1.2, 1.8)).toBeNaN();
  });
});
