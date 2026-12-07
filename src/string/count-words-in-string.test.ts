import { afterEach, describe, expect, it, vi } from "vitest";
import { countWordsInString } from "./index.js";

// Spreading Intl copies nothing (its members are non-enumerable), so copy every own property.
function stubIntlWithout(...members: string[]): void {
  const intl = Object.defineProperties({}, Object.getOwnPropertyDescriptors(Intl));
  for (const member of members) Reflect.deleteProperty(intl, member);
  vi.stubGlobal("Intl", intl);
}

function countWithSegmenter(text: string, locale: string): number {
  const segments = new Intl.Segmenter(locale, { granularity: "word" }).segment(text);
  return [...segments].filter((segment) => segment.isWordLike).length;
}

describe("countWordsInString", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reads null and undefined as empty", () => {
    expect(countWordsInString(null)).toBe(0);
    expect(countWordsInString(undefined)).toBe(0);
    expect(countWordsInString(null, null)).toBe(0);
  });

  it("counts words", () => {
    expect(countWordsInString("hello world")).toBe(2);
  });

  // "".split(/\s+/) is [""], length 1 — so whitespace-only used to count as a word.
  it("returns 0 for empty and whitespace-only input", () => {
    expect(countWordsInString("")).toBe(0);
    expect(countWordsInString("   ")).toBe(0);
  });

  it("treats any whitespace run as one separator", () => {
    expect(countWordsInString("one\t two\nthree")).toBe(3);
  });

  it("counts a single word", () => {
    expect(countWordsInString("hello")).toBe(1);
  });

  it("counts hyphenated words and contractions once, as before", () => {
    expect(countWordsInString("a state-of-the-art e-mail", { locale: "en" })).toBe(3);
    expect(countWordsInString("don't stop — go", { locale: "en" })).toBe(4);
  });

  // A sentence in Chinese or Thai, which puts no spaces between words, counted as 1.
  it("splits scripts written without spaces into words", () => {
    expect(countWordsInString("我喜欢学习中文", { locale: "zh" })).toBe(
      countWithSegmenter("我喜欢学习中文", "zh"),
    );
    expect(countWordsInString("我喜欢学习中文", { locale: "zh" })).toBeGreaterThan(1);
    expect(countWordsInString("ฉันชอบเรียนภาษาไทย", { locale: "th" })).toBe(
      countWithSegmenter("ฉันชอบเรียนภาษาไทย", "th"),
    );
    expect(countWordsInString("ฉันชอบเรียนภาษาไทย", { locale: "th" })).toBeGreaterThan(1);
    expect(countWordsInString("私は学生です。", { locale: "ja" })).toBe(
      countWithSegmenter("私は学生です。", "ja"),
    );
  });

  it("adds up mixed text and ignores punctuation inside an unspaced run", () => {
    const chinese = "我喜欢学习中文。";
    expect(countWordsInString(`I said ${chinese} twice`, { locale: "zh" })).toBe(
      3 + countWithSegmenter(chinese, "zh"),
    );
  });

  it("counts spaced scripts, emoji and right-to-left text by whitespace", () => {
    expect(countWordsInString("안녕하세요 세계", { locale: "ko" })).toBe(2);
    expect(countWordsInString("مرحبا بالعالم", { locale: "ar" })).toBe(2);
    expect(countWordsInString("👍 great job", { locale: "en" })).toBe(3);
    expect(countWordsInString("İstanbul ışıl", { locale: "tr" })).toBe(2);
  });

  it("falls back to the runtime's segmenter for an invalid locale", () => {
    expect(
      countWordsInString("我喜欢学习中文", { locale: "not a locale!!" }),
    ).toBeGreaterThan(1);
  });

  it("counts an unspaced run as one word where Intl.Segmenter is missing", () => {
    stubIntlWithout("Segmenter");
    expect(countWordsInString("我喜欢学习中文 hello world", { locale: "zh" })).toBe(3);
    expect(countWordsInString("hello world")).toBe(2);
  });

  it("runs in linear time on long input", () => {
    expect(countWordsInString("a ".repeat(200_000))).toBe(200_000);
    expect(
      countWordsInString(`${"中".repeat(200_000)}`, { locale: "zh" }),
    ).toBeGreaterThan(0);
  });
});
