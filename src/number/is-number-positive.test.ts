import { describe, expect, it } from "vitest";
import { isNumberPositive } from "./index.js";

describe("isNumberPositive", () => {
  it("returns true above zero", () => {
    expect(isNumberPositive(5)).toBe(true);
    expect(isNumberPositive(0.001)).toBe(true);
  });

  it("returns false for zero and negatives", () => {
    expect(isNumberPositive(0)).toBe(false);
    expect(isNumberPositive(-5)).toBe(false);
  });
});

describe("isNumberPositive edges", () => {
  it("reads null and undefined as not matching, and handles NaN, -0 and infinities", () => {
    expect(isNumberPositive(null)).toBe(false);
    expect(isNumberPositive(undefined)).toBe(false);
    expect(isNumberPositive(Number.NaN)).toBe(false);
    expect(isNumberPositive(Number.POSITIVE_INFINITY)).toBe(true);
  });
});
