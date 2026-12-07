import { describe, expect, it } from "vitest";
import { compareDates } from "./index.js";

describe("compareDates", () => {
  it("sorts ascending", () => {
    const a = new Date(2024, 0, 1);
    const b = new Date(2024, 5, 1);
    expect([b, a].sort(compareDates)).toEqual([a, b]);
  });

  it("returns the -1/0/1 contract directly", () => {
    const a = new Date(2024, 0, 1);
    const b = new Date(2024, 5, 1);
    expect(compareDates(a, b)).toBe(-1);
    expect(compareDates(b, a)).toBe(1);
  });

  it("treats equal instants as equal", () => {
    expect(compareDates(new Date(1000), new Date(1000))).toBe(0);
  });

  it("sorts Invalid Dates and null last, and treats two of them as equal", () => {
    const jan = new Date(2024, 0, 1);
    const feb = new Date(2024, 1, 1);
    const invalid = new Date(Number.NaN);
    expect([invalid, feb, null, jan].sort(compareDates)).toEqual([
      jan,
      feb,
      invalid,
      null,
    ]);
    expect(compareDates(invalid, jan)).toBe(1);
    expect(compareDates(jan, null)).toBe(-1);
    expect(compareDates(invalid, undefined)).toBe(0);
  });
});
