import { describe, expect, it } from "vitest";
import { isolated } from "./_test-helpers.js";
import { DEFAULT_REQUIRED_MESSAGES, validateRequired } from "./index.js";

describe("form validators", () => {
  it("required across shapes", () => {
    expect(validateRequired("x", { fieldName: "Name" }).valid).toBe(true);
    expect(validateRequired("  ", { fieldName: "Name" }).message).toBe(
      `${isolated("Name")} is required`,
    );
    expect(validateRequired([], { fieldName: "Tags" }).valid).toBe(false);
    expect(validateRequired(0, { fieldName: "Count" }).valid).toBe(true);
  });

  it("rejects null and undefined by name", () => {
    expect(validateRequired(null, { fieldName: "Venue" }).message).toBe(
      `${isolated("Venue")} is required`,
    );
    expect(validateRequired(undefined, { fieldName: "Venue" }).valid).toBe(false);
  });

  it("accepts false and non-empty arrays", () => {
    expect(validateRequired(false, { fieldName: "Consent" }).valid).toBe(true);
    expect(validateRequired(["a"], { fieldName: "Tags" }).valid).toBe(true);
  });
});

describe("default copy", () => {
  // Was "Field is required": a placeholder name instead of an instruction.
  it("needs no field name when none is given", () => {
    expect(validateRequired("")).toEqual({
      valid: false,
      message: "Complete this field",
    });
    expect(validateRequired("", { fieldName: "  " }).message).toBe("Complete this field");
    expect(validateRequired("", { fieldName: null as never }).message).toBe(
      "Complete this field",
    );
  });

  it("isolates a right-to-left field name so it can't reorder the sentence", () => {
    const message = validateRequired(undefined, {
      fieldName: "البريد الإلكتروني",
    }).message;
    expect(message).toBe("\u2068البريد الإلكتروني\u2069 is required");
  });
});

describe("messages", () => {
  it("replaces the message with a string or a function of the raw field name", () => {
    expect(
      validateRequired("", { fieldName: "Name", messages: { required: "Required" } })
        .message,
    ).toBe("Required");
    expect(
      validateRequired(null, {
        fieldName: "Nom",
        messages: { required: ({ fieldName }) => `${fieldName} est requis` },
      }).message,
    ).toBe("Nom est requis");
  });

  it("passes an empty field name to a message function when none is given", () => {
    expect(
      validateRequired(null, {
        messages: { required: ({ fieldName }) => `[${fieldName}]` },
      }).message,
    ).toBe("[]");
  });

  it("keeps the default for null options and exports it", () => {
    expect(validateRequired("", null as never).message).toBe("Complete this field");
    expect(
      typeof DEFAULT_REQUIRED_MESSAGES.required === "function" &&
        DEFAULT_REQUIRED_MESSAGES.required({ fieldName: "Name" }),
    ).toBe(`${isolated("Name")} is required`);
  });
});
