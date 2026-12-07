import { describe, expect, it } from "vitest";
import { isStringPalindrome } from "./index.js";

describe("isStringPalindrome", () => {
  it("ignores case and punctuation", () => {
    expect(isStringPalindrome("A man, a plan, a canal: Panama")).toBe(true);
    expect(isStringPalindrome("hello")).toBe(false);
  });

  it("accepts even-length and numeric palindromes", () => {
    expect(isStringPalindrome("abba")).toBe(true);
    expect(isStringPalindrome("12321")).toBe(true);
  });

  it("treats single characters and empty input as palindromes", () => {
    expect(isStringPalindrome("x")).toBe(true);
    expect(isStringPalindrome("")).toBe(true);
    expect(isStringPalindrome(null)).toBe(true);
    expect(isStringPalindrome(undefined)).toBe(true);
  });

  // Only a–z and 0–9 were kept, so any other script reduced to "" and passed.
  it("compares letters from every script", () => {
    expect(isStringPalindrome("ابت")).toBe(false);
    expect(isStringPalindrome("ابا")).toBe(true);
    expect(isStringPalindrome("Аргентина манит негра")).toBe(true);
    expect(isStringPalindrome("Привет")).toBe(false);
  });

  it("ignores accents and the final-sigma form", () => {
    expect(isStringPalindrome("Ésope reste ici et se repose")).toBe(true);
    expect(isStringPalindrome("ΣΑΣ")).toBe(true);
  });
});
