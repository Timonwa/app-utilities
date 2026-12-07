import { afterEach, describe, expect, it, vi } from "vitest";
import { maskString } from "./index.js";

// Spreading Intl copies nothing (its members are non-enumerable), so copy every own property.
function stubIntlWithout(...members: string[]): void {
  const intl = Object.defineProperties({}, Object.getOwnPropertyDescriptors(Intl));
  for (const member of members) Reflect.deleteProperty(intl, member);
  vi.stubGlobal("Intl", intl);
}

describe("maskString", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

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

  // It sliced UTF-16 units, leaving a lone surrogate and one bullet per unit.
  it("hides and keeps whole emoji, one bullet each", () => {
    expect(maskString("👍👍👍👍👍", 3)).toBe("••👍👍👍");
    expect(maskString("👍👍👍👍👍", 2)).toBe("•••👍👍");
    expect(maskString("🇳🇬🇬🇧🇺🇸", 1)).toBe("••🇺🇸");
    expect(maskString("👩\u200D👩\u200D👧1234", 4)).toBe("•1234");
  });

  // NFD "José" with 1 visible showed the combining accent alone.
  it("keeps a combining accent with its letter", () => {
    expect(maskString("Jose\u0301", 1)).toBe("•••e\u0301");
    expect(maskString("Jose\u0301", 1).normalize("NFC")).toBe("•••é");
  });

  it("masks right-to-left and CJK text by character", () => {
    expect(maskString("שלום עולם", 2)).toBe("•••••••לם");
    expect(maskString("東京都港区", 2)).toBe("•••港区");
  });

  it("uses a custom mask character", () => {
    expect(maskString("4242424242424242", 4, { maskCharacter: "*" })).toBe(
      "************4242",
    );
    expect(maskString("1234", 4, { maskCharacter: "X" })).toBe("XXXX");
    expect(maskString("secret", 2, { maskCharacter: null })).toBe("••••et");
    expect(maskString("secret", 2, null)).toBe("••••et");
  });

  it("never splits a surrogate pair where Intl.Segmenter is missing", () => {
    stubIntlWithout("Segmenter");
    expect(maskString("👍👍👍👍👍", 3)).toBe("••👍👍👍");
  });

  it("reads null and undefined as empty", () => {
    expect(maskString(null)).toBe("");
    expect(maskString(undefined)).toBe("");
    expect(maskString("")).toBe("");
  });
});
