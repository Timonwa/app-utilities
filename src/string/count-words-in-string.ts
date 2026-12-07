export interface CountWordsInStringOptions {
  /** Tunes Intl.Segmenter for scripts such as Chinese. Defaults to the runtime's. */
  locale?: string;
}

// Scripts written without spaces between words, so a whitespace split reads a sentence as one word.
const UNSPACED_SCRIPT =
  /[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}\p{sc=Thai}\p{sc=Lao}\p{sc=Khmer}\p{sc=Myanmar}]/u;

function createWordSegmenter(locale: string | undefined): Intl.Segmenter | undefined {
  if (typeof Intl.Segmenter !== "function") return undefined;
  try {
    return new Intl.Segmenter(locale, { granularity: "word" });
  } catch {
    try {
      return new Intl.Segmenter(undefined, { granularity: "word" });
    } catch {
      return undefined;
    }
  }
}

function countWordLikeSegments(token: string, segmenter: Intl.Segmenter): number {
  let count = 0;
  for (const { isWordLike } of segmenter.segment(token)) if (isWordLike) count += 1;
  return count;
}

/**
 * Counts the words in a string, including Chinese, Japanese and Thai, which put no spaces between words; 0 for empty or blank input.
 *
 * Whitespace separates words, so "e-mail" and "don't" count once. A run in an unspaced script
 * is split with `Intl.Segmenter`'s dictionary ("我喜欢学习中文" is 4), tuned by `locale`
 * (default: the runtime's). Where `Intl.Segmenter` is missing (Hermes) such a run counts as one.
 *
 * @example countWordsInString("hello world") // 2
 */
export function countWordsInString(
  value: string | null | undefined,
  options: CountWordsInStringOptions | null = {},
): number {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) return 0;
  let segmenter: Intl.Segmenter | undefined;
  let count = 0;
  for (const token of trimmed.split(/\s+/)) {
    if (!UNSPACED_SCRIPT.test(token)) {
      count += 1;
      continue;
    }
    // Built on first need, so English text never pays for a segmenter.
    segmenter ??= createWordSegmenter(options?.locale);
    count += segmenter ? Math.max(1, countWordLikeSegments(token, segmenter)) : 1;
  }
  return count;
}
