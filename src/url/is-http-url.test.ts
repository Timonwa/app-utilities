import { describe, expect, it } from "vitest";
import { isHttpUrl } from "./index.js";

describe("isHttpUrl", () => {
  it("accepts absolute http and https URLs", () => {
    expect(isHttpUrl("https://example.com/a?b=1#c")).toBe(true);
    expect(isHttpUrl("http://localhost:3000")).toBe(true);
    expect(isHttpUrl("HTTPS://EXAMPLE.COM")).toBe(true);
  });

  it("rejects what startsWith('http') would let through", () => {
    expect(isHttpUrl("httpfoo")).toBe(false);
    expect(isHttpUrl("http-not-a-url")).toBe(false);
    expect(isHttpUrl("http://")).toBe(false);
  });

  it("rejects other schemes and relative paths", () => {
    expect(isHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isHttpUrl("data:text/html,x")).toBe(false);
    expect(isHttpUrl("mailto:a@b.com")).toBe(false);
    expect(isHttpUrl("/about")).toBe(false);
    expect(isHttpUrl("example.com")).toBe(false);
  });

  it("tolerates empty and non-string input", () => {
    expect(isHttpUrl("")).toBe(false);
    expect(isHttpUrl(null as unknown as string)).toBe(false);
  });
});
