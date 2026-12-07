import { describe, expect, it } from "vitest";
import { convertStringToUpperSnakeCase } from "./index.js";

describe("convertStringToUpperSnakeCase", () => {
  // It threw a TypeError on `null`.
  it("reads null and undefined as an empty string", () => {
    expect(convertStringToUpperSnakeCase(null)).toBe("");
    expect(convertStringToUpperSnakeCase(undefined)).toBe("");
  });

  it("drops punctuation rather than encoding it", () => {
    expect(convertStringToUpperSnakeCase("my new flag")).toBe("MY_NEW_FLAG");
    expect(convertStringToUpperSnakeCase("v2 rollout")).toBe("V2_ROLLOUT");
  });

  it("accepts camelCase and kebab-case input", () => {
    expect(convertStringToUpperSnakeCase("myNewFlag")).toBe("MY_NEW_FLAG");
    expect(convertStringToUpperSnakeCase("my-new-flag")).toBe("MY_NEW_FLAG");
  });

  it("strips punctuation that survives word-splitting", () => {
    expect(convertStringToUpperSnakeCase("my new flag!")).toBe("MY_NEW_FLAG");
  });

  it("returns an empty string when there are no words", () => {
    expect(convertStringToUpperSnakeCase("")).toBe("");
    expect(convertStringToUpperSnakeCase("?!")).toBe("");
  });

  // Non-ASCII letters were deleted after upper-casing, so "hello wörld" became "HELLO_WRLD".
  it("folds accents to ASCII instead of dropping letters", () => {
    expect(convertStringToUpperSnakeCase("hello wörld")).toBe("HELLO_WORLD");
    expect(convertStringToUpperSnakeCase("Straße façade")).toBe("STRASSE_FACADE");
    expect(convertStringToUpperSnakeCase("ØresundBridge")).toBe("ORESUND_BRIDGE");
  });

  it("drops a word with no ASCII form without leaving a stray underscore", () => {
    expect(convertStringToUpperSnakeCase("привет world")).toBe("WORLD");
    expect(convertStringToUpperSnakeCase("world 世界")).toBe("WORLD");
  });

  it("keeps an acronym's plural together", () => {
    expect(convertStringToUpperSnakeCase("maxIDs")).toBe("MAX_IDS");
  });
});
