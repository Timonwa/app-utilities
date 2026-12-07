import { describe, expect, it } from "vitest";
import { decodeBase64Url, encodeBase64Url } from "./index.js";

describe("decodeBase64Url", () => {
  it("decodes unpadded base64url", () => {
    expect(decodeBase64Url("eyJhIjoxfQ")).toBe('{"a":1}');
  });

  it("round-trips unicode through encodeBase64Url", () => {
    expect(decodeBase64Url(encodeBase64Url("Fête 👍"))).toBe("Fête 👍");
  });

  // The original returned "{}" here, which reads downstream as a valid empty payload.
  it("returns null rather than something that parses", () => {
    expect(decodeBase64Url("!!!not base64!!!")).toBeNull();
  });

  // TextDecoder without `fatal` turned these bytes into "�" instead of failing.
  it("returns null for bytes that are not valid UTF-8", () => {
    expect(decodeBase64Url("_w")).toBeNull();
    expect(decodeBase64Url("wyg")).toBeNull();
  });

  it("returns null for characters outside the base64url alphabet", () => {
    expect(decodeBase64Url("eyJhIjoxfQ+/")).toBeNull();
    expect(decodeBase64Url("eyJh Ijox fQ")).toBeNull();
    expect(decodeBase64Url("eyJh=IjoxfQ")).toBeNull();
  });

  it("returns null for an impossible length", () => {
    expect(decodeBase64Url("a")).toBeNull();
  });

  it("accepts input that still carries its padding", () => {
    expect(decodeBase64Url("eyJhIjoxfQ==")).toBe('{"a":1}');
  });

  it("returns an empty string, not null, for an empty payload", () => {
    expect(decodeBase64Url("")).toBe("");
  });

  // String(null) is "null", which is valid base64 and decoded to garbage bytes.
  it("reads null and undefined as empty", () => {
    expect(decodeBase64Url(null)).toBe("");
    expect(decodeBase64Url(undefined)).toBe("");
  });

  it("checks the alphabet in linear time", () => {
    expect(decodeBase64Url(`${"A".repeat(200_000)}!`)).toBeNull();
  });
});
