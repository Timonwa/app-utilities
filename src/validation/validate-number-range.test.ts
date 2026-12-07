import { describe, expect, it } from "vitest";
import { isolated } from "./_test-helpers.js";
import { DEFAULT_NUMBER_RANGE_MESSAGES, validateNumberRange } from "./index.js";

describe("validateNumberRange", () => {
  it("accepts a value inside the range", () => {
    expect(validateNumberRange(5, { min: 1, max: 10 })).toEqual({ valid: true });
  });

  it("is inclusive at both bounds", () => {
    expect(validateNumberRange(1, { min: 1, max: 10 })).toEqual({ valid: true });
    expect(validateNumberRange(10, { min: 1, max: 10 })).toEqual({ valid: true });
  });

  it("names the whole range when a value falls outside either bound", () => {
    for (const value of [0, 11]) {
      expect(validateNumberRange(value, { min: 1, max: 10 })).toEqual({
        valid: false,
        message: "Enter a number between 1 and 10",
      });
    }
  });

  it("uses a field name, isolated, in the message", () => {
    expect(validateNumberRange(-1, { min: 0, max: 5, fieldName: "Quantity" })).toEqual({
      valid: false,
      message: `${isolated("Quantity")} must be between 0 and 5`,
    });
    expect(validateNumberRange(5, { min: 6, fieldName: "مبلغ" }).message).toBe(
      "\u2068مبلغ\u2069 must be 6 or more",
    );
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
        message: "Enter a number",
      });
    }
    expect(
      validateNumberRange(null as never, { min: 0, max: 5, fieldName: "Quantity" })
        .message,
    ).toBe(`${isolated("Quantity")} must be a number`);
  });
});

describe("one-sided bounds and formatting", () => {
  // Was "Budget must be at least 1000000".
  it("formats bounds with en-US grouping", () => {
    expect(validateNumberRange(5, { min: 1e6, fieldName: "Budget" }).message).toBe(
      `${isolated("Budget")} must be 1,000,000 or more`,
    );
    expect(validateNumberRange(0.5, { min: 1234.5678 }).message).toBe(
      "Enter a number that is 1,234.5678 or more",
    );
  });

  it("says or less for a maximum alone", () => {
    expect(validateNumberRange(11, { max: 10 }).message).toBe(
      "Enter a number that is 10 or less",
    );
    expect(validateNumberRange(11, { max: 10, fieldName: "Guests" }).message).toBe(
      `${isolated("Guests")} must be 10 or less`,
    );
  });

  it("takes an options object, with a missing bound unbounded", () => {
    expect(validateNumberRange(1e9, { min: 1 }).valid).toBe(true);
    expect(validateNumberRange(-1e9, { max: 10 }).valid).toBe(true);
    expect(validateNumberRange(5, null as never)).toEqual({ valid: true });
  });
});

describe("bounds that fail every value", () => {
  it("fails closed on a NaN bound without printing NaN", () => {
    expect(validateNumberRange(5, { min: Number.NaN })).toEqual({
      valid: false,
      message: "Enter a number in the allowed range",
    });
    expect(validateNumberRange(5, { min: 1, max: Number.NaN }).message).toBe(
      "Enter a number in the allowed range",
    );
    expect(validateNumberRange(5, { max: Number.NaN, fieldName: "Seats" }).message).toBe(
      `${isolated("Seats")} must be in the allowed range`,
    );
  });

  it("doesn't name the other bound when one can never be met", () => {
    expect(
      validateNumberRange(5, { min: Number.POSITIVE_INFINITY, max: 10 }).message,
    ).toBe("Enter a number in the allowed range");
  });
});

describe("messages", () => {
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
    expect(validateNumberRange(6, { min: 1, max: 5, messages }).message).toBe(" ≤ 5");
  });

  it("keeps the default for any message not replaced", () => {
    expect(
      validateNumberRange(6, { min: 1, max: 5, messages: { tooSmall: "Too small" } })
        .message,
    ).toBe("Enter a number between 1 and 5");
    expect(Object.keys(DEFAULT_NUMBER_RANGE_MESSAGES)).toEqual([
      "notNumber",
      "tooSmall",
      "tooLarge",
    ]);
  });
});
