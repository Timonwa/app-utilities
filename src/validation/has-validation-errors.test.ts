import { describe, expect, it } from "vitest";
import { hasValidationErrors } from "./index.js";

describe("hasValidationErrors", () => {
  it("returns true when any result is invalid", () => {
    expect(
      hasValidationErrors([{ valid: true }, { valid: false, message: "nope" }]),
    ).toBe(true);
  });

  it("returns false when every result is valid", () => {
    expect(hasValidationErrors([{ valid: true }, { valid: true }])).toBe(false);
  });

  it("returns false for an empty list", () => {
    expect(hasValidationErrors([])).toBe(false);
  });
});

describe("null input", () => {
  it("reads a null or undefined list as empty instead of throwing", () => {
    expect(hasValidationErrors(null)).toBe(false);
    expect(hasValidationErrors(undefined)).toBe(false);
  });

  it("skips null entries", () => {
    expect(hasValidationErrors([null, { valid: true }])).toBe(false);
    expect(hasValidationErrors([null, { valid: false }])).toBe(true);
  });
});
