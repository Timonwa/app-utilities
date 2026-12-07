import { describe, expect, it } from "vitest";
import { capitalizeString } from "./index.js";

describe("capitalizeString", () => {
  // It returned `null` despite its `string` return type.
  it("reads null and undefined as an empty string", () => {
    expect(capitalizeString(null)).toBe("");
    expect(capitalizeString(undefined)).toBe("");
  });

  it("leaves the remainder alone", () => {
    expect(capitalizeString("hello")).toBe("Hello");
    // The reason this isn't es-toolkit's `capitalize`, which would give "Mcdonald".
    expect(capitalizeString("McDonald")).toBe("McDonald");
  });

  it("handles single characters and accented first letters", () => {
    expect(capitalizeString("a")).toBe("A");
    expect(capitalizeString("étoile")).toBe("Étoile");
  });

  it("returns empty input untouched", () => {
    expect(capitalizeString("")).toBe("");
  });

  // "ß" capitalized to "SS", turning "ßeta" into "SSeta".
  it("leaves a first letter whose capital is two letters as written", () => {
    expect(capitalizeString("ßeta")).toBe("ßeta");
    expect(capitalizeString("ﬁle")).toBe("ﬁle");
  });

  it("capitalizes a letter outside the BMP and keeps a combining accent attached", () => {
    expect(capitalizeString("\u{10428}x")).toBe("\u{10400}x");
    expect(capitalizeString("e\u0301lan")).toBe("E\u0301lan");
  });

  it("leaves a first character with no case alone", () => {
    expect(capitalizeString("1st")).toBe("1st");
    expect(capitalizeString("👍 ok")).toBe("👍 ok");
  });

  it("applies a locale's casing rules when given one", () => {
    expect(capitalizeString("istanbul", { locale: "tr" })).toBe("İstanbul");
    expect(capitalizeString("ırmak", { locale: "tr-TR" })).toBe("Irmak");
    expect(capitalizeString("istanbul", { locale: "en" })).toBe("Istanbul");
    expect(capitalizeString("ijssel", { locale: "nl" })).toBe("Ijssel");
  });

  it("keeps locale-independent casing without a locale or with an invalid one", () => {
    expect(capitalizeString("istanbul")).toBe("Istanbul");
    expect(capitalizeString("istanbul", null)).toBe("Istanbul");
    expect(capitalizeString("istanbul", { locale: "not a locale!!" })).toBe("Istanbul");
  });

  it("leaves right-to-left and CJK text, which has no case, alone", () => {
    expect(capitalizeString("שלום", { locale: "he" })).toBe("שלום");
    expect(capitalizeString("東京", { locale: "ja" })).toBe("東京");
  });
});
