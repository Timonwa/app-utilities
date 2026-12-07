import { describe, expect, it } from "vitest";
import { isExternalUrl } from "./index.js";

const origin = "https://timonwa.com";

describe("isExternalUrl", () => {
  it("treats other origins, protocol-relative and non-http links as external", () => {
    expect(isExternalUrl("https://github.com/timonwa", origin)).toBe(true);
    expect(isExternalUrl("//evil.com/x", origin)).toBe(true);
    expect(isExternalUrl("https://blog.timonwa.com", origin)).toBe(true);
    expect(isExternalUrl("http://timonwa.com", origin)).toBe(true);
    expect(isExternalUrl("mailto:hi@timonwa.com", origin)).toBe(true);
  });

  it("treats relative links and the same origin as internal", () => {
    for (const href of ["/about", "about", "#top", "?q=1", "", "https://timonwa.com/x"]) {
      expect(isExternalUrl(href, origin), href).toBe(false);
    }
    expect(isExternalUrl("/x", "https://timonwa.com/blog/post")).toBe(false);
  });

  it("returns false when the origin cannot be parsed", () => {
    expect(isExternalUrl("https://x.com", "not a url")).toBe(false);
    expect(isExternalUrl(null as unknown as string, origin)).toBe(false);
  });
});
