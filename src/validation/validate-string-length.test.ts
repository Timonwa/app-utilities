import { afterEach, describe, expect, it, vi } from "vitest";
import { isolated } from "./_test-helpers.js";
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
      "Enter a number between 1 and 10",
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

  // Was "Field must be at least 1 characters": a placeholder name and a wrong plural.
  it("needs no field name and picks character or characters by count", () => {
    expect(validateStringLength("", { minLength: 1, maxLength: 5 }).message).toBe(
      "Enter at least 1 character",
    );
    expect(validateStringLength("", { minLength: 5 }).message).toBe(
      "Enter at least 5 characters",
    );
    expect(validateStringLength("ab", { maxLength: 1 }).message).toBe(
      "Enter no more than 1 character",
    );
    expect(validateStringLength("", { minLength: 1, fieldName: "Name" }).message).toBe(
      `${isolated("Name")} must be at least 1 character`,
    );
  });

  it("formats a large bound with en-US grouping", () => {
    expect(validateStringLength("x".repeat(1001), { maxLength: 1000 }).message).toBe(
      "Enter no more than 1,000 characters",
    );
  });

  it("isolates a right-to-left field name in the default copy", () => {
    expect(validateStringLength("", { minLength: 2, fieldName: "الاسم" }).message).toBe(
      "\u2068الاسم\u2069 must be at least 2 characters",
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
    stubIntlWithout("Segmenter");
    expect(typeof Intl.Segmenter).toBe("undefined");
    expect(typeof Intl.NumberFormat).toBe("function");
    vi.resetModules();
    const fresh = await import("./index.js");
    expect(
      fresh.validateStringLength("👍👍👍", { minLength: 1, maxLength: 3 }).valid,
    ).toBe(true);
    expect(fresh.validateStringLength("🇳🇬", { minLength: 1, maxLength: 1 }).valid).toBe(
      false,
    );
    expect(
      fresh.validateStringLength("x".repeat(1001), { maxLength: 1000 }).message,
    ).toBe("Enter no more than 1,000 characters");
  });

  it("formats bounds without grouping where Intl.NumberFormat is missing", async () => {
    stubIntlWithout("NumberFormat");
    expect(typeof Intl.NumberFormat).toBe("undefined");
    expect(typeof Intl.Segmenter).toBe("function");
    vi.resetModules();
    const fresh = await import("./index.js");
    expect(
      fresh.validateStringLength("x".repeat(1001), { maxLength: 1000 }).message,
    ).toBe("Enter no more than 1000 characters");
  });
});

// Intl's members are non-enumerable, so copy their descriptors rather than spreading.
function stubIntlWithout(...members: string[]): void {
  const partial = Object.create(
    Object.getPrototypeOf(Intl),
    Object.getOwnPropertyDescriptors(Intl),
  ) as Record<string, unknown>;
  for (const member of members) delete partial[member];
  vi.stubGlobal("Intl", partial);
}

describe("null input, options form and messages", () => {
  it("reads null and undefined as an empty string instead of throwing", () => {
    expect(
      validateStringLength(null, { minLength: 1, maxLength: 5, fieldName: "Bio" }),
    ).toEqual({
      valid: false,
      message: `${isolated("Bio")} must be at least 1 character`,
    });
    expect(validateStringLength(undefined, { minLength: 0, maxLength: 5 }).valid).toBe(
      true,
    );
  });

  it("takes only an options object, with a missing bound unbounded", () => {
    expect(validateStringLength("hi", { minLength: 3, fieldName: "Bio" }).message).toBe(
      `${isolated("Bio")} must be at least 3 characters`,
    );
    expect(validateStringLength("x".repeat(500), { minLength: 1 }).valid).toBe(true);
    expect(validateStringLength("hello", { maxLength: 4 }).message).toBe(
      "Enter no more than 4 characters",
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
  it("fails every value when a bound is NaN, without printing NaN", () => {
    expect(validateStringLength("abc", { minLength: Number.NaN })).toEqual({
      valid: false,
      message: "Enter text of an allowed length",
    });
    expect(
      validateStringLength("abc", { maxLength: Number.NaN, fieldName: "Bio" }).message,
    ).toBe(`${isolated("Bio")} is not an allowed length`);
  });

  it("passes the raw field name, or an empty one, to a message function", () => {
    const tooShort = ({ fieldName }: { fieldName: string }) => `[${fieldName}]`;
    expect(
      validateStringLength("", { minLength: 1, messages: { tooShort } }).message,
    ).toBe("[]");
    expect(
      validateStringLength("", { minLength: 1, fieldName: "Bio", messages: { tooShort } })
        .message,
    ).toBe("[Bio]");
  });

  it("exports the English defaults it uses", () => {
    expect(
      typeof DEFAULT_STRING_LENGTH_MESSAGES.tooShort === "function" &&
        DEFAULT_STRING_LENGTH_MESSAGES.tooShort({
          fieldName: "Bio",
          minLength: 3,
          maxLength: 9,
        }),
    ).toBe(`${isolated("Bio")} must be at least 3 characters`);
  });
});
