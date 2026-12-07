import { describe, expect, it } from "vitest";
import { getInitialsFromName } from "./index.js";

describe("getInitialsFromName", () => {
  it("takes the first and last words", () => {
    expect(getInitialsFromName("Ada King Lovelace")).toBe("AL");
    expect(getInitialsFromName("ada lovelace")).toBe("AL");
    expect(getInitialsFromName("Cher")).toBe("C");
  });

  it("skips punctuation, symbols and emoji", () => {
    expect(getInitialsFromName("(Ada) Lovelace")).toBe("AL");
    expect(getInitialsFromName("🙂 Ada & Lovelace")).toBe("AL");
  });

  it("keeps non-ASCII letters whole", () => {
    expect(getInitialsFromName("Émile Zola")).toBe("ÉZ");
    expect(getInitialsFromName("E\u0301mile Zola")).toBe("ÉZ");
    expect(getInitialsFromName("王小明")).toBe("王");
  });

  it("returns empty when there is nothing to take", () => {
    expect(getInitialsFromName("")).toBe("");
    expect(getInitialsFromName("  !!  ")).toBe("");
    expect(getInitialsFromName(null)).toBe("");
  });

  // "ß" upper-cases to "SS", so "ßeta ßeta" gave "SSSS".
  it("takes one letter from a capital that is two", () => {
    expect(getInitialsFromName("ßeta ßeta")).toBe("SS");
    expect(getInitialsFromName("ﬁona ﬂynn")).toBe("FF");
  });

  it("keeps a letter's combining accent with it", () => {
    expect(getInitialsFromName("q\u0301uinn z\u0327ola")).toBe("Q\u0301Z\u0327");
  });

  it("applies a locale's casing rules when given one", () => {
    expect(getInitialsFromName("isil ince", { locale: "tr" })).toBe("İİ");
    expect(getInitialsFromName("ışıl ince", { locale: "tr" })).toBe("Iİ");
    expect(getInitialsFromName("isil ince")).toBe("II");
    expect(getInitialsFromName("isil ince", null)).toBe("II");
    expect(getInitialsFromName("isil ince", { locale: "not a locale!!" })).toBe("II");
  });

  it("reads right-to-left names", () => {
    expect(getInitialsFromName("محمد علي", { locale: "ar" })).toBe("مع");
  });
});
