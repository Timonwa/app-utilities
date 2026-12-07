import { describe, expect, it } from "vitest";
import { isTimingSafeEqual } from "./index.js";

describe("isTimingSafeEqual", () => {
  it("accepts an exact match", () => {
    expect(isTimingSafeEqual("secret-token", "secret-token")).toBe(true);
  });
  it("rejects a near miss and a case difference", () => {
    expect(isTimingSafeEqual("secret-token", "secret-tokeN")).toBe(false);
  });
  it("rejects different lengths, including prefixes and empty strings", () => {
    expect(isTimingSafeEqual("secret", "secret-token")).toBe(false);
    expect(isTimingSafeEqual("", "x")).toBe(false);
  });
  it("rejects two empty strings, so an unset secret never matches an empty token", () => {
    expect(isTimingSafeEqual("", "")).toBe(false);
  });
  it("fails closed when either value is missing or not a string", () => {
    expect(isTimingSafeEqual(undefined, undefined)).toBe(false);
    expect(isTimingSafeEqual(null, null)).toBe(false);
    expect(isTimingSafeEqual(null, "null")).toBe(false);
    expect(isTimingSafeEqual(undefined, "undefined")).toBe(false);
    expect(isTimingSafeEqual("secret-token", undefined)).toBe(false);
    expect(isTimingSafeEqual(42 as never, 42 as never)).toBe(false);
  });
  it("handles multi-byte UTF-8 comparison", () => {
    expect(isTimingSafeEqual("₦100", "₦100")).toBe(true);
    expect(isTimingSafeEqual("₦100", "₦101")).toBe(false);
  });
});
