import { describe, expect, it } from "vitest";
import {
  convertStringToCamelCase,
  convertStringToKebabCase,
  convertStringToSnakeCase,
  convertStringToTitleCase,
  convertStringToUpperSnakeCase,
} from "./index.js";

// The reason case conversion is ours and not es-toolkit's: es-toolkit treats a digit
// as a word boundary, which mangles version-numbered slugs and flag names.
describe("case conversion keeps digits attached to their word", () => {
  it("does not split v2 into v-2", () => {
    expect(convertStringToKebabCase("v2 rollout")).toBe("v2-rollout");
    expect(convertStringToSnakeCase("v2 rollout")).toBe("v2_rollout");
    expect(convertStringToUpperSnakeCase("v2 rollout")).toBe("V2_ROLLOUT");
    expect(convertStringToTitleCase("v2 rollout")).toBe("V2 Rollout");
    expect(convertStringToCamelCase("v2 rollout")).toBe("v2Rollout");
  });

  it("still splits camelCase humps and acronyms", () => {
    expect(convertStringToKebabCase("api2Key")).toBe("api2-key");
    expect(convertStringToKebabCase("XMLHttpRequest")).toBe("xml-http-request");
    expect(convertStringToKebabCase("HTMLElement")).toBe("html-element");
    expect(convertStringToKebabCase("getHTTPResponseCode")).toBe(
      "get-http-response-code",
    );
    expect(convertStringToKebabCase("ABCDef")).toBe("abc-def");
    expect(convertStringToKebabCase("IDs")).toBe("ids");
  });

  it("runs in linear time on a long run of capitals or punctuation", () => {
    expect(convertStringToKebabCase(`a${"!".repeat(200_000)}b`)).toBe("a-b");
    expect(convertStringToKebabCase("AAs".repeat(70_000))).toBe(
      `${"aas-".repeat(69_999)}aas`,
    );
    const capitals = "A".repeat(200_000);
    expect(convertStringToKebabCase(capitals)).toBe("a".repeat(200_000));
    expect(convertStringToSnakeCase(`${capitals}b`)).toBe(`${"a".repeat(199_999)}_ab`);
    expect(convertStringToUpperSnakeCase(capitals)).toBe(capitals);
    expect(convertStringToTitleCase(capitals)).toHaveLength(200_000);
    expect(convertStringToCamelCase(capitals)).toHaveLength(200_000);
  });
});

// Splitting matched only [A-Z] and [a-z], so "helloWörld" stayed one word and "userIDs" became "user-i-ds".
describe("case conversion splits words in any script", () => {
  it("splits camelCase humps on non-ASCII letters", () => {
    expect(convertStringToKebabCase("helloWörld")).toBe("hello-wörld");
    expect(convertStringToSnakeCase("émileZola")).toBe("émile_zola");
    expect(convertStringToCamelCase("Émile zola")).toBe("émileZola");
    expect(convertStringToTitleCase("ünterÖffnung")).toBe("Ünter Öffnung");
  });

  it("keeps an acronym's plural together", () => {
    expect(convertStringToKebabCase("userIDs")).toBe("user-ids");
    expect(convertStringToSnakeCase("getURLsForIDs")).toBe("get_urls_for_ids");
    expect(convertStringToCamelCase("user IDs")).toBe("userIds");
    expect(convertStringToKebabCase("APIsAreCool")).toBe("apis-are-cool");
    expect(convertStringToKebabCase("HTTPServer")).toBe("http-server");
    expect(convertStringToKebabCase("HTTPSConnection")).toBe("https-connection");
  });

  // Only whitespace, "-", "_" and "." split, so "Hello, World!" became "hello,-world!".
  it("splits on any punctuation and drops apostrophes", () => {
    expect(convertStringToKebabCase("Hello, World!")).toBe("hello-world");
    expect(convertStringToSnakeCase("Don't stop (now)")).toBe("dont_stop_now");
    expect(convertStringToCamelCase("rock & roll/2")).toBe("rockRoll2");
  });

  it("keeps combining accents inside their word", () => {
    expect(convertStringToKebabCase("Cafe\u0301 Noir")).toBe("cafe\u0301-noir");
  });
});

describe("convertStringToKebabCase", () => {
  // It threw a TypeError on `null`.
  it("reads null and undefined as an empty string", () => {
    expect(convertStringToKebabCase(null)).toBe("");
    expect(convertStringToKebabCase(undefined)).toBe("");
  });

  it("accepts snake and dotted input", () => {
    expect(convertStringToKebabCase("user.first_name")).toBe("user-first-name");
  });

  it("returns an empty string when there are no words", () => {
    expect(convertStringToKebabCase("")).toBe("");
    expect(convertStringToKebabCase("  --  ")).toBe("");
  });
});
