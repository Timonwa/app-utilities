import { afterEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_STRING_LENGTH_MESSAGES,
  validateNumberRange,
  validateStringLength,
} from "./index.js";

describe("form validators", () => {
  it("lengths and ranges name the field", () => {
    expect(
      validateStringLength("hi", { minLength: 3, maxLength: 10, fieldName: "Bio" })
        .message,
    ).toContain("Bio");
    expect(validateNumberRange(11, { min: 1, max: 10 }).message).toBe(
      "Value must be no more than 10",
    );
  });

  it("treats both bounds as inclusive", () => {
    expect(validateStringLength("abc", { minLength: 3, maxLength: 10 }).valid).toBe(true);
    expect(
      validateStringLength("abcdefghij", { minLength: 3, maxLength: 10 }).valid,
    ).toBe(true);
    expect(validateStringLength("ab", { minLength: 3, maxLength: 10 }).valid).toBe(false);
    expect(
      validateStringLength("abcdefghijk", { minLength: 3, maxLength: 10 }).valid,
    ).toBe(false);
  });

  it("defaults the field name to Field", () => {
    expect(validateStringLength("", { minLength: 1, maxLength: 5 }).message).toBe(
      "Field must be at least 1 characters",
    );
  });
});

describe("user-perceived characters", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it("counts emoji, flags and combining marks as one character each", () => {
    expect(validateStringLength("👍👍👍", { minLength: 1, maxLength: 3 }).valid).toBe(
      true,
    );
    expect(validateStringLength("🇳🇬", { minLength: 1, maxLength: 1 }).valid).toBe(true);
    expect(validateStringLength("e\u0301", { minLength: 1, maxLength: 1 }).valid).toBe(
      true,
    );
    expect(validateStringLength("👍👍👍👍", { minLength: 1, maxLength: 3 }).valid).toBe(
      false,
    );
  });

  it("falls back to code points where Intl.Segmenter is missing", async () => {
    vi.stubGlobal("Intl", Object.create(Intl, { Segmenter: { value: undefined } }));
    vi.resetModules();
    const fresh = await import("./index.js");
    expect(
      fresh.validateStringLength("👍👍👍", { minLength: 1, maxLength: 3 }).valid,
    ).toBe(true);
    expect(fresh.validateStringLength("🇳🇬", { minLength: 1, maxLength: 1 }).valid).toBe(
      false,
    );
  });
});

describe("null input, options form and messages", () => {
  it("reads null and undefined as an empty string instead of throwing", () => {
    expect(
      validateStringLength(null, { minLength: 1, maxLength: 5, fieldName: "Bio" }),
    ).toEqual({
      valid: false,
      message: "Bio must be at least 1 characters",
    });
    expect(validateStringLength(undefined, { minLength: 0, maxLength: 5 }).valid).toBe(
      true,
    );
  });

  it("takes only an options object, with a missing bound unbounded", () => {
    expect(validateStringLength("hi", { minLength: 3, fieldName: "Bio" }).message).toBe(
      "Bio must be at least 3 characters",
    );
    expect(validateStringLength("x".repeat(500), { minLength: 1 }).valid).toBe(true);
    expect(validateStringLength("hello", { maxLength: 4 }).message).toBe(
      "Field must be no more than 4 characters",
    );
  });

  it("replaces messages with strings or functions of the bounds", () => {
    expect(
      validateStringLength("hello", {
        maxLength: 4,
        fieldName: "Bio",
        messages: {
          tooLong: ({ fieldName, maxLength }) => `${fieldName}: ${maxLength} max`,
        },
      }).message,
    ).toBe("Bio: 4 max");
    expect(
      validateStringLength("", { minLength: 1, messages: { tooShort: "Required" } })
        .message,
    ).toBe("Required");
  });

  // A NaN bound (an unparsed env value, say) used to let every length through.
  it("fails every value when a bound is NaN", () => {
    expect(validateStringLength("abc", { minLength: Number.NaN }).valid).toBe(false);
    expect(validateStringLength("abc", { maxLength: Number.NaN }).valid).toBe(false);
  });

  it("exports the English defaults it uses", () => {
    expect(
      typeof DEFAULT_STRING_LENGTH_MESSAGES.tooShort === "function" &&
        DEFAULT_STRING_LENGTH_MESSAGES.tooShort({
          fieldName: "Bio",
          minLength: 3,
          maxLength: 9,
        }),
    ).toBe("Bio must be at least 3 characters");
  });
});
