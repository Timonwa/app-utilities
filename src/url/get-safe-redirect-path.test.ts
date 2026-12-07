import { describe, expect, it } from "vitest";
import { getSafeRedirectPath } from "./index.js";

describe("getSafeRedirectPath", () => {
  it("accepts same-origin paths", () => {
    expect(getSafeRedirectPath("/account", "/")).toBe("/account");
    expect(getSafeRedirectPath("/a/b?x=1", "/")).toBe("/a/b?x=1");
  });

  it("rejects every open-redirect shape", () => {
    for (const evil of [
      "//evil.com",
      "/\\evil.com",
      "https://evil.com",
      "javascript:alert(1)",
      "/%2F%2Fevil.com",
      "%2Fevil",
      "",
      undefined,
    ]) {
      expect(getSafeRedirectPath(evil, "/fallback")).toBe("/fallback");
    }
  });

  it("takes URLSearchParams.get's null directly and reads it as missing", () => {
    const searchParams = new URLSearchParams("next=/account");
    expect(getSafeRedirectPath(searchParams.get("redirect"), "/fallback")).toBe(
      "/fallback",
    );
    expect(getSafeRedirectPath(searchParams.get("next"), "/fallback")).toBe("/account");
  });

  it("rejects percent-encoded backslash and embedded scheme variants", () => {
    expect(getSafeRedirectPath("/%5Cevil.com", "/fallback")).toBe("/fallback");
    expect(getSafeRedirectPath("/a%3A/b", "/fallback")).toBe("/fallback");
  });

  it("rejects malformed percent-encoding rather than throwing", () => {
    expect(getSafeRedirectPath("/%zz", "/fallback")).toBe("/fallback");
  });

  it("keeps hashes and nested paths that stay same-origin", () => {
    expect(getSafeRedirectPath("/a/b/c#section", "/")).toBe("/a/b/c#section");
  });
});

describe("dot segments and colons", () => {
  it("rejects paths whose dot segments normalize to a protocol-relative URL", () => {
    for (const evil of [
      "/%2e%2e//evil.com",
      "/%2E%2E//evil.com",
      "/.//evil.com",
      "/..//evil.com",
      "/a/..\\/evil.com",
      "/%2e%2e/%2fevil.com",
      "/%09/evil.com",
    ]) {
      expect(getSafeRedirectPath(evil, "/fallback"), evil).toBe("/fallback");
    }
  });

  it("rejects a scheme in the first path segment, raw or encoded", () => {
    expect(getSafeRedirectPath("/javascript:alert(1)", "/fallback")).toBe("/fallback");
    expect(getSafeRedirectPath("/javascript%3Aalert(1)", "/fallback")).toBe("/fallback");
  });

  it("returns legitimate paths with a colon exactly as given", () => {
    for (const path of [
      "/time/12:30",
      "/search?next=https://x.com",
      "/a#b:c",
      "/12:30",
      "/files/a%3Ab",
    ]) {
      expect(getSafeRedirectPath(path, "/fallback"), path).toBe(path);
    }
  });

  it("keeps a dot segment that stays inside the site, unnormalized", () => {
    expect(getSafeRedirectPath("/a/../b", "/fallback")).toBe("/a/../b");
  });
});
