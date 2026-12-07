import { describe, expect, it } from "vitest";
import { joinUrlPath } from "./index.js";

describe("joinUrlPath", () => {
  it("leaves exactly one slash between parts", () => {
    expect(joinUrlPath("https://api.example.com/v1/", "/users/", "42")).toBe(
      "https://api.example.com/v1/users/42",
    );
    expect(joinUrlPath("https://a.com//", "//b//", "c")).toBe("https://a.com/b/c");
  });

  it("keeps the base path a leading slash would lose with new URL()", () => {
    expect(joinUrlPath("https://api.example.com/v1", "/users")).toBe(
      "https://api.example.com/v1/users",
    );
  });

  it("keeps a trailing slash on the last segment", () => {
    expect(joinUrlPath("https://a.com", "docs/")).toBe("https://a.com/docs/");
  });

  it("skips empty segments and returns the base alone untouched", () => {
    expect(joinUrlPath("https://a.com/", "", "/", "x")).toBe("https://a.com/x");
    expect(joinUrlPath("https://a.com/")).toBe("https://a.com/");
    expect(joinUrlPath("https://a.com/", "")).toBe("https://a.com/");
  });

  it("handles root and empty bases", () => {
    expect(joinUrlPath("/", "about")).toBe("/about");
    expect(joinUrlPath("", "about", "team")).toBe("about/team");
    expect(joinUrlPath(null as unknown as string, "x")).toBe("x");
  });

  it("does not encode, so a query or hash on the last segment survives", () => {
    expect(joinUrlPath("https://a.com", "search?q=a b#top")).toBe(
      "https://a.com/search?q=a b#top",
    );
  });

  // A quadratic regex would take minutes here, so the test timeout catches a regression.
  it("finishes on long runs of slashes", () => {
    const slashes = "/".repeat(200_000);
    expect(joinUrlPath(`${slashes}a`, `${slashes}b`)).toBe(`${slashes}a/b`);
  });
});
