import { describe, expect, it } from "vitest";
import { convertStringToSnakeCase } from "./index.js";

describe("convertStringToSnakeCase", () => {
  // It threw a TypeError on `null`.
  it("reads null and undefined as an empty string", () => {
    expect(convertStringToSnakeCase(null)).toBe("");
    expect(convertStringToSnakeCase(undefined)).toBe("");
  });

  it("converts camelCase and PascalCase", () => {
    expect(convertStringToSnakeCase("HelloWorld")).toBe("hello_world");
    expect(convertStringToSnakeCase("helloWorld")).toBe("hello_world");
  });

  it("converts spaced, hyphenated, and dotted words", () => {
    expect(convertStringToSnakeCase("hello world")).toBe("hello_world");
    expect(convertStringToSnakeCase("hello-world")).toBe("hello_world");
    expect(convertStringToSnakeCase("user.first_name")).toBe("user_first_name");
  });

  it("keeps digits attached to their word", () => {
    expect(convertStringToSnakeCase("v2 Rollout")).toBe("v2_rollout");
    expect(convertStringToSnakeCase("api2Endpoint")).toBe("api2_endpoint");
  });

  it("splits consecutive-capital runs like XMLHttp", () => {
    expect(convertStringToSnakeCase("XMLHttpRequest")).toBe("xml_http_request");
  });

  // Input with no words came back unchanged, so "---" stayed "---".
  it("returns an empty string when there are no words", () => {
    expect(convertStringToSnakeCase("")).toBe("");
    expect(convertStringToSnakeCase("---")).toBe("");
  });
});
