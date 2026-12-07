import { describe, expect, it } from "vitest";
import { escapeHtml } from "./index.js";

describe("escapeHtml", () => {
  it("escapes all five significant characters, quotes included", () => {
    expect(escapeHtml(`<a href="x" title='y'>Tom & Jerry</a>`)).toBe(
      "&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;Tom &amp; Jerry&lt;/a&gt;",
    );
  });

  it("escapes an existing entity again rather than trusting it", () => {
    expect(escapeHtml("&amp;")).toBe("&amp;amp;");
  });

  it("leaves other text, unicode included, alone", () => {
    expect(escapeHtml("Fête ₦100 😀")).toBe("Fête ₦100 😀");
    expect(escapeHtml("")).toBe("");
    expect(escapeHtml(null as unknown as string)).toBe("");
  });
});
