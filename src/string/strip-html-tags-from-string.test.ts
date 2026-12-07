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

  // Block tags were removed outright, so "<p>a</p><p>b</p>" came back as "ab".
  it("keeps words apart across block-level tags", () => {
    expect(stripHtmlTagsFromString("<p>a</p><p>b</p>")).toBe("a b");
    expect(stripHtmlTagsFromString("<h1>Title</h1>Body")).toBe("Title Body");
    expect(stripHtmlTagsFromString("one<br>two<BR/>three<br />four")).toBe(
      "one two three four",
    );
    expect(stripHtmlTagsFromString("<table><tr><td>1</td><td>2</td></tr></table>")).toBe(
      "1 2",
    );
    expect(stripHtmlTagsFromString('<DIV class="x">a</DIV><section>b</section>')).toBe(
      "a b",
    );
    expect(stripHtmlTagsFromString("a<hr>b<blockquote>c</blockquote><pre>d</pre>")).toBe(
      "a b c d",
    );
  });

  it("collapses the whitespace around block tags into one space", () => {
    expect(stripHtmlTagsFromString("<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>")).toBe(
      "One Two",
    );
    expect(stripHtmlTagsFromString("a  <b></b>  <p>c")).toBe("a c");
    expect(stripHtmlTagsFromString("<p> </p><p>\t</p>")).toBe("");
  });

  it("removes inline tags without a space and leaves other whitespace alone", () => {
    expect(stripHtmlTagsFromString("H<b>ell</b>o")).toBe("Hello");
    expect(stripHtmlTagsFromString('<span>a</span><a href="/">b</a><i>c</i>')).toBe(
      "abc",
    );
    expect(stripHtmlTagsFromString("x  y<p>z")).toBe("x  y z");
    // Only exact block names count, not tags that merely start with one.
    expect(stripHtmlTagsFromString("a<param>b<progress>c")).toBe("abc");
  });

  it("runs in linear time on block tags and the whitespace between them", () => {
    expect(stripHtmlTagsFromString("a<p>".repeat(200_000))).toHaveLength(399_999);
    expect(stripHtmlTagsFromString("<p> ".repeat(200_000))).toBe("");
    expect(stripHtmlTagsFromString("x <b> <p>".repeat(200_000))).toHaveLength(399_999);
    expect(stripHtmlTagsFromString(`a<p>${" ".repeat(200_000)}b`)).toBe("a b");
  });

  it("runs in linear time on unclosed brackets", () => {
    expect(stripHtmlTagsFromString("<".repeat(200_000))).toHaveLength(200_000);
    expect(stripHtmlTagsFromString("<script".repeat(200_000))).toHaveLength(1_400_000);
    expect(stripHtmlTagsFromString(`<style>${"</style".repeat(200_000)}`)).toBe("");
  });
});
