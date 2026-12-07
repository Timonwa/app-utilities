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
    expect(getInitialsFromName(null as unknown as string)).toBe("");
  });
});
