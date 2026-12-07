import { describe, expect, it } from "vitest";
import { DEFAULT_REQUIRED_MESSAGES, validateRequired } from "./index.js";

describe("form validators", () => {
  it("required across shapes", () => {
    expect(validateRequired("x", { fieldName: "Name" }).valid).toBe(true);
    expect(validateRequired("  ", { fieldName: "Name" }).message).toBe(
      "Name is required",
    );
    expect(validateRequired([], { fieldName: "Tags" }).valid).toBe(false);
    expect(validateRequired(0, { fieldName: "Count" }).valid).toBe(true);
  });

  it("rejects null and undefined by name", () => {
    expect(validateRequired(null, { fieldName: "Venue" }).message).toBe(
      "Venue is required",
    );
    expect(validateRequired(undefined, { fieldName: "Venue" }).valid).toBe(false);
  });

  it("accepts false and non-empty arrays", () => {
    expect(validateRequired(false, { fieldName: "Consent" }).valid).toBe(true);
    expect(validateRequired(["a"], { fieldName: "Tags" }).valid).toBe(true);
  });
});

describe("messages", () => {
  it("replaces the message with a string or a function of the field name", () => {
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

  it("keeps the default for null options and exports it", () => {
    expect(validateRequired("", null as never).message).toBe("Field is required");
    expect(validateRequired("").message).toBe("Field is required");
    expect(typeof DEFAULT_REQUIRED_MESSAGES.required).toBe("function");
  });
});
