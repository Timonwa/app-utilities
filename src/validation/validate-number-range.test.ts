import { describe, expect, it } from "vitest";
import { DEFAULT_NUMBER_RANGE_MESSAGES, validateNumberRange } from "./index.js";

describe("validateNumberRange", () => {
  it("accepts a value inside the range", () => {
    expect(validateNumberRange(5, { min: 1, max: 10 })).toEqual({ valid: true });
  });

  it("is inclusive at both bounds", () => {
    expect(validateNumberRange(1, { min: 1, max: 10 })).toEqual({ valid: true });
    expect(validateNumberRange(10, { min: 1, max: 10 })).toEqual({ valid: true });
  });

  it("rejects a value below the minimum with the default field name", () => {
    expect(validateNumberRange(0, { min: 1, max: 10 })).toEqual({
      valid: false,
      message: "Value must be at least 1",
    });
  });

  it("rejects a value above the maximum", () => {
    expect(validateNumberRange(11, { min: 1, max: 10 })).toEqual({
      valid: false,
      message: "Value must be no more than 10",
    });
  });

  it("uses a custom field name in the message", () => {
    expect(validateNumberRange(-1, { min: 0, max: 5, fieldName: "Quantity" })).toEqual({
      valid: false,
      message: "Quantity must be at least 0",
    });
  });

  it("rejects NaN, infinities and missing values instead of passing them", () => {
    for (const value of [
      Number.NaN,
      Number("abc"),
      Number.POSITIVE_INFINITY,
      -Infinity,
    ]) {
      expect(validateNumberRange(value, { min: 1, max: 10 }), String(value)).toEqual({
        valid: false,
        message: "Value must be a number",
      });
    }
    expect(
      validateNumberRange(null as never, { min: 0, max: 5, fieldName: "Quantity" })
        .message,
    ).toBe("Quantity must be a number");
  });
});

describe("options form and messages", () => {
  it("fails every value when a bound is NaN", () => {
    expect(validateNumberRange(5, { min: Number.NaN }).message).toBe(
      "Value must be at least NaN",
    );
    expect(validateNumberRange(5, { max: Number.NaN }).valid).toBe(false);
  });

  it("takes an options object, with a missing bound unbounded", () => {
    expect(validateNumberRange(0, { min: 1, fieldName: "Quantity" }).message).toBe(
      "Quantity must be at least 1",
    );
    expect(validateNumberRange(1e9, { min: 1 }).valid).toBe(true);
    expect(validateNumberRange(-1e9, { max: 10 }).valid).toBe(true);
  });

  it("replaces each message with a string or a function of the bounds", () => {
    const messages = {
      notNumber: "Enter a number",
      tooSmall: ({ min }: { min: number }) => `Min ${min}`,
      tooLarge: ({ fieldName, max }: { fieldName: string; max: number }) =>
        `${fieldName} ≤ ${max}`,
    };
    expect(validateNumberRange(Number.NaN, { min: 1, max: 5, messages }).message).toBe(
      "Enter a number",
    );
    expect(validateNumberRange(0, { min: 1, max: 5, messages }).message).toBe("Min 1");
    expect(
      validateNumberRange(6, { min: 1, max: 5, fieldName: "Seats", messages }).message,
    ).toBe("Seats ≤ 5");
  });

  it("keeps the default for any message not replaced", () => {
    expect(
      validateNumberRange(6, { min: 1, max: 5, messages: { tooSmall: "Too small" } })
        .message,
    ).toBe("Value must be no more than 5");
    expect(Object.keys(DEFAULT_NUMBER_RANGE_MESSAGES)).toEqual([
      "notNumber",
      "tooSmall",
      "tooLarge",
    ]);
  });
});
