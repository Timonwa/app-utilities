import { describe, expect, it } from "vitest";
import { reverseString } from "./index.js";

describe("reverseString", () => {
  it("reverses by code point so astral characters survive", () => {
    expect(reverseString("hello")).toBe("olleh");
    // split("") would tear this into two broken surrogate halves.
    expect(reverseString("ab🎉")).toBe("🎉ba");
  });

  it("returns empty and single-character input untouched", () => {
    expect(reverseString("")).toBe("");
    expect(reverseString("a")).toBe("a");
  });

  it("handles accented characters", () => {
    expect(reverseString("café")).toBe("éfac");
  });

  // Reversing code points swapped each flag's letters, giving 🇸🇺🇬🇳.
  it("keeps flags whole", () => {
    expect(reverseString("🇳🇬🇺🇸")).toBe("🇺🇸🇳🇬");
  });

  it("keeps ZWJ emoji and combining marks with their character", () => {
    const family = "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}";
    expect(reverseString(`a${family}b`)).toBe(`b${family}a`);
    expect(reverseString("cafe\u0301")).toBe("e\u0301fac");
  });

  // It returned `null` despite its `string` return type.
  it("reads null and undefined as an empty string", () => {
    expect(reverseString(null)).toBe("");
    expect(reverseString(undefined)).toBe("");
  });
});
