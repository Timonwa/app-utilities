import { describe, expect, it } from "vitest";
import { truncateString } from "./index.js";

describe("truncateString", () => {
  it("never exceeds the requested length", () => {
    const result = truncateString("This is a long string", 10);
    expect(result).toBe("This is a…");
    expect(result.length).toBeLessThanOrEqual(10);
  });

  it("returns short input untouched", () => {
    expect(truncateString("short", 10)).toBe("short");
  });

  it("degrades to a hard cut when there is no room for the ellipsis", () => {
    expect(truncateString("abcdef", 1)).toBe("a");
    expect(truncateString("abcdef", 0)).toBe("");
  });

  // A UTF-16 slice left half an emoji or a flag's first letter before the ellipsis.
  it("cuts before an emoji, flag or accented letter rather than through it", () => {
    expect(truncateString("👍👍👍👍", 5)).toBe("👍👍…");
    expect(truncateString("Hi 🇳🇬🇳🇬", 6)).toBe("Hi…");
    expect(truncateString("\u{1F468}\u200D\u{1F469}\u200D\u{1F467} family", 6)).toBe("…");
    expect(truncateString("cafe\u0301 au lait", 5)).toBe("caf…");
    expect(truncateString("👍👍", 1)).toBe("");
  });

  it("still counts length in UTF-16 units, so the result fits a field limit", () => {
    // Five graphemes would fit 5 untouched; eight UTF-16 units don't.
    const result = truncateString("ab👍👍👍", 5);
    expect(result).toBe("ab👍…");
    expect(result).toHaveLength(5);
  });

  // NaN gave "…" and a negative length chopped characters off the end.
  it("truncates nothing for a negative, NaN or infinite maxLength", () => {
    expect(truncateString("hello", Number.NaN)).toBe("hello");
    expect(truncateString("hello", -1)).toBe("hello");
    expect(truncateString("hello", Number.POSITIVE_INFINITY)).toBe("hello");
    expect(truncateString("hello", Number.NEGATIVE_INFINITY)).toBe("hello");
  });

  it("rounds a fractional maxLength down", () => {
    expect(truncateString("This is a long string", 10.9)).toBe("This is a…");
  });

  // It returned `null` despite its `string` return type.
  it("reads null and undefined as an empty string", () => {
    expect(truncateString(null, 10)).toBe("");
    expect(truncateString(undefined, 10)).toBe("");
  });

  // The ellipsis was a third positional argument.
  it("takes the ellipsis in an options object", () => {
    expect(truncateString("This is a long string", 12, { ellipsis: "..." })).toBe(
      "This is a...",
    );
    expect(truncateString("This is a long string", 9, { ellipsis: "" })).toBe(
      "This is a",
    );
    expect(truncateString("abcdef", 3, { ellipsis: "..." })).toBe("abc");
  });

  it("reads a null ellipsis or null options as the default", () => {
    expect(truncateString("This is a long string", 10, { ellipsis: null })).toBe(
      "This is a…",
    );
    expect(truncateString("This is a long string", 10, null)).toBe("This is a…");
    expect(truncateString("This is a long string", 10, {})).toBe("This is a…");
  });
});
