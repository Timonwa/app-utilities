import { describe, expect, expectTypeOf, it } from "vitest";
import { isValidDate, type ValidDate } from "./index.js";

describe("isValidDate", () => {
  it("accepts real Date instances", () => {
    expect(isValidDate(new Date(2024, 0, 15))).toBe(true);
    expect(isValidDate(new Date(0))).toBe(true);
  });

  it("rejects Invalid Date instances", () => {
    expect(isValidDate(new Date("invalid"))).toBe(false);
    expect(isValidDate(new Date(Number.NaN))).toBe(false);
  });

  it("rejects non-Date values", () => {
    expect(isValidDate("2024-01-15")).toBe(false);
    expect(isValidDate(1_705_276_800_000)).toBe(false);
    expect(isValidDate(null)).toBe(false);
    expect(isValidDate(undefined)).toBe(false);
  });

  // A plain `date is Date` guard narrowed a failing Date to never.
  it("narrows to ValidDate and keeps a failing Date a Date", () => {
    const date: Date = new Date(Number.NaN);
    if (isValidDate(date)) {
      expectTypeOf(date).toEqualTypeOf<ValidDate>();
    } else {
      expectTypeOf(date).toEqualTypeOf<Date>();
    }
  });
});
