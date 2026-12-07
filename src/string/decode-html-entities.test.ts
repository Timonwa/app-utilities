import { describe, expect, it } from "vitest";
import { decodeHtmlEntities, escapeHtml } from "./index.js";

describe("decodeHtmlEntities", () => {
  it("decodes named, decimal and hex references", () => {
    expect(decodeHtmlEntities("Tom &amp; Jerry&#39;s &mdash; &#x1F600; &AMP;")).toBe(
      "Tom & Jerry's — 😀 &",
    );
    expect(decodeHtmlEntities("a&nbsp;b")).toBe("a\u00a0b");
  });

  it("decodes once, never twice", () => {
    expect(decodeHtmlEntities("&amp;lt;script&amp;gt;")).toBe("&lt;script&gt;");
  });

  it("leaves unknown names and prototype keys as written", () => {
    expect(decodeHtmlEntities("&bogus; &constructor; &toString;")).toBe(
      "&bogus; &constructor; &toString;",
    );
  });

  it("replaces invalid code points the way HTML parsers do", () => {
    expect(decodeHtmlEntities("&#0;&#xD800;&#x110000;")).toBe("\ufffd\ufffd\ufffd");
  });

  it("inverts escapeHtml", () => {
    const text = `<p class="x">Tom & Jerry's</p>`;
    expect(decodeHtmlEntities(escapeHtml(text))).toBe(text);
  });

  it("tolerates empty and null", () => {
    expect(decodeHtmlEntities("")).toBe("");
    expect(decodeHtmlEntities(null as unknown as string)).toBe("");
  });
});
