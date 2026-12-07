import { describe, expect, it } from "vitest";
import { stripHtmlTagsFromString } from "./index.js";

describe("stripHtmlTagsFromString", () => {
  it("produces plain text", () => {
    expect(stripHtmlTagsFromString("<p>Hello</p>")).toBe("Hello");
  });

  it("strips tags with attributes and keeps the text between them", () => {
    expect(stripHtmlTagsFromString('<a href="/x">link</a>')).toBe("link");
    expect(stripHtmlTagsFromString("a <b>b</b> c")).toBe("a b c");
  });

  it("trims the leftover text", () => {
    expect(stripHtmlTagsFromString("  <b>Hi</b>  ")).toBe("Hi");
  });

  it("passes tag-free text through and empties empty input", () => {
    expect(stripHtmlTagsFromString("no tags here")).toBe("no tags here");
    expect(stripHtmlTagsFromString("")).toBe("");
    expect(stripHtmlTagsFromString(null)).toBe("");
    expect(stripHtmlTagsFromString(undefined)).toBe("");
  });

  it("drops script and style elements with their contents", () => {
    expect(stripHtmlTagsFromString("a<script>alert(1)</script>b")).toBe("ab");
    expect(
      stripHtmlTagsFromString('<STYLE type="text/css">p { color: red }</Style >Hi'),
    ).toBe("Hi");
    expect(stripHtmlTagsFromString("<script>x</style>y</script>z")).toBe("z");
    expect(stripHtmlTagsFromString("<p>Hi</p><script>never closed")).toBe("Hi");
    expect(stripHtmlTagsFromString("<scripts>kept</scripts>")).toBe("kept");
  });

  it("keeps a lone angle bracket that opens no tag", () => {
    expect(stripHtmlTagsFromString("1 < 2 and <b>bold</b>")).toBe("1 < 2 and bold");
  });

  it("runs in linear time on unclosed brackets", () => {
    expect(stripHtmlTagsFromString("<".repeat(200_000))).toHaveLength(200_000);
    expect(stripHtmlTagsFromString("<script".repeat(200_000))).toHaveLength(1_400_000);
    expect(stripHtmlTagsFromString(`<style>${"</style".repeat(200_000)}`)).toBe("");
  });
});
