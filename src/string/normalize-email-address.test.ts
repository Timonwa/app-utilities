import { describe, expect, it } from "vitest";
import { normalizeEmailAddress } from "./index.js";

describe("normalizeEmailAddress", () => {
  it("trims and lowercases the whole address", () => {
    expect(normalizeEmailAddress("  Ada.Lovelace@Example.COM ")).toBe(
      "ada.lovelace@example.com",
    );
  });

  it("keeps plus tags and dots, which are separate mailboxes elsewhere", () => {
    expect(normalizeEmailAddress("a.b+news@x.com")).toBe("a.b+news@x.com");
  });

  it("normalizes decomposed unicode so equal addresses compare equal", () => {
    expect(normalizeEmailAddress("Jose\u0301@x.com")).toBe(
      normalizeEmailAddress("José@x.com"),
    );
  });

  it("is locale-independent for the dotted I", () => {
    expect(normalizeEmailAddress("IAN@X.COM")).toBe("ian@x.com");
  });

  it("removes invisible format characters", () => {
    expect(normalizeEmailAddress("ada\u200B@example.com")).toBe("ada@example.com");
    expect(normalizeEmailAddress("\uFEFFada@exam\u00ADple.com\u200D")).toBe(
      "ada@example.com",
    );
  });

  it("folds full-width letters and symbols with NFKC", () => {
    expect(normalizeEmailAddress("Ａｄａ＠Ｅｘａｍｐｌｅ．ｃｏｍ")).toBe(
      "ada@example.com",
    );
  });

  it("tolerates empty and null", () => {
    expect(normalizeEmailAddress("")).toBe("");
    expect(normalizeEmailAddress(null)).toBe("");
    expect(normalizeEmailAddress(undefined)).toBe("");
  });
});
