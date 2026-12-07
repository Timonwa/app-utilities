import { describe, expect, expectTypeOf, it } from "vitest";
import { isValidMillis, type ValidMillis } from "./index.js";

describe("isValidMillis", () => {
  it("accepts finite numbers a Date can hold, including zero", () => {
    expect(isValidMillis(1_705_276_800_000)).toBe(true);
    expect(isValidMillis(0)).toBe(true);
    expect(isValidMillis(8.64e15)).toBe(true);
  });

  // Used to reject every timestamp before 1970.
  it("accepts negative (pre-1970) millis", () => {
    expect(isValidMillis(-1)).toBe(true);
    expect(isValidMillis(-8.64e15)).toBe(true);
  });

  it("rejects millis beyond a Date's range", () => {
    expect(isValidMillis(8.64e15 + 1)).toBe(false);
    expect(isValidMillis(-8.64e15 - 1)).toBe(false);
  });

  it("rejects NaN and infinities", () => {
    expect(isValidMillis(Number.NaN)).toBe(false);
    expect(isValidMillis(Number.POSITIVE_INFINITY)).toBe(false);
  });

  it("rejects non-numbers", () => {
    expect(isValidMillis("1705276800000")).toBe(false);
    expect(isValidMillis(new Date(0))).toBe(false);
    expect(isValidMillis(null)).toBe(false);
  });

  // A plain `value is number` guard narrowed a failing number to never.
  it("narrows to ValidMillis and keeps a failing number a number", () => {
    const value: number = Number.NaN;
    if (isValidMillis(value)) {
      expectTypeOf(value).toEqualTypeOf<ValidMillis>();
    } else {
      expectTypeOf(value).toEqualTypeOf<number>();
    }
  });
});
