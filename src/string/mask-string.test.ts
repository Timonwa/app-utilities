import { describe, expect, it } from "vitest";
import { maskString } from "./index.js";

describe("maskString", () => {
  it("leaves the trailing characters visible", () => {
    expect(maskString("4242424242424242")).toBe("••••••••••••4242");
  });

  it("respects a custom visible count", () => {
    expect(maskString("secret-token", 2)).toBe("••••••••••en");
  });

  // Returning a short value unmasked showed a CVV or PIN in full.
  it("masks a value no longer than the visible count in full", () => {
    expect(maskString("1234")).toBe("••••");
    expect(maskString("1234", 4)).toBe("••••");
    expect(maskString("123", 4)).toBe("•••");
    expect(maskString("7", 1)).toBe("•");
  });

  it("keeps the masked output the same length as the input", () => {
    expect(maskString("4242424242424242").length).toBe(16);
  });

  it("hides everything when the visible count is not a positive whole number", () => {
    expect(maskString("secret-token", 0)).toBe("••••••••••••");
    expect(maskString("secret-token", -2)).toBe("••••••••••••");
    expect(maskString("secret-token", Number.NaN)).toBe("••••••••••••");
    expect(maskString("secret-token", 2.5)).toBe("••••••••••••");
    expect(maskString("secret-token", Number.POSITIVE_INFINITY)).toBe("••••••••••••");
  });

  it("reads null and undefined as empty", () => {
    expect(maskString(null)).toBe("");
    expect(maskString(undefined)).toBe("");
    expect(maskString("")).toBe("");
  });
});
