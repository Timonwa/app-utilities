/**
 * Splits a string into words on camelCase humps and on anything that is not a letter, digit
 * or combining mark — but never between a letter and a digit, so "v2" and "api2" stay intact.
 * Apostrophes are dropped first, so "don't" stays one word.
 */
export function splitWords(value: string): string[] {
  return (
    value
      .replace(/['’]/g, "")
      // XMLHttp -> XML Http, but userIDs keeps "IDs" whole: an uppercase run then a lone "s" is a plural.
      // A lookahead, not `(\p{Lu}+)(\p{Lu}\p{Ll})`, which backtracks quadratically on a run of capitals.
      .replace(/(\p{Lu})(?=\p{Lu}(?!s(?!\p{Ll}))\p{Ll})/gu, "$1 ")
      .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2")
      .split(/[^\p{L}\p{N}\p{M}]+/u)
      .filter(Boolean)
  );
}

// Letters NFKD leaves whole, so they would otherwise be dropped rather than folded.
const UNDECOMPOSABLE_LETTERS: Readonly<Record<string, string>> = {
  ß: "ss",
  æ: "ae",
  œ: "oe",
  ø: "o",
  đ: "d",
  ð: "d",
  ł: "l",
  þ: "th",
  ı: "i",
};

/**
 * Lower-cases and folds letters to their ASCII form — "Straße" → "strasse", "Fête" → "fete".
 * Letters with no ASCII form (Cyrillic, CJK) are left as they are for the caller to drop.
 */
export function foldToLowercaseAscii(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[ßæœøđðłþı]/g, (letter) => UNDECOMPOSABLE_LETTERS[letter] ?? letter);
}

/**
 * Folds text for accent- and case-insensitive matching: "Curaçao" and "İstanbul" become
 * "curacao" and "istanbul". Compatibility forms fold too ("ﬁ" → "fi"), and a typographic
 * apostrophe matches a typed one.
 */
export function foldStringForComparison(value: string | null | undefined): string {
  // Lower-casing first turns "İ" into "i" plus a combining dot, which the mark strip drops.
  return (
    String(value ?? "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      // A final sigma is the same letter as σ; lower-casing picks one by position.
      .replace(/ς/g, "σ")
      // Phone keyboards type ’ where a desktop types '.
      .replace(/’/g, "'")
  );
}

// Created on first use, not at import, so the module stays free of side effects.
let graphemeSegmenter: Intl.Segmenter | undefined;

/**
 * Yields user-perceived characters, so a flag, a ZWJ emoji or a letter with its combining
 * accent stays whole. Falls back to code points on a runtime without `Intl.Segmenter`.
 */
export function* iterateStringGraphemes(value: string): Generator<string> {
  if (typeof Intl.Segmenter !== "function") {
    yield* value;
    return;
  }
  graphemeSegmenter ??= new Intl.Segmenter(undefined, { granularity: "grapheme" });
  for (const { segment } of graphemeSegmenter.segment(value)) yield segment;
}

/**
 * Upper-cases with a locale's rules ("i" → "İ" in Turkish), or with the locale-independent
 * rules when none is given, so the runtime's own locale never changes the result.
 */
export function toUpperCaseForLocale(value: string, locale: string | undefined): string {
  if (!locale) return value.toUpperCase();
  try {
    return value.toLocaleUpperCase(locale);
  } catch {
    // An invalid tag throws a RangeError; a casing helper is not worth a crash.
    return value.toUpperCase();
  }
}

/** Lower-cases with a locale's rules ("I" → "ı" in Turkish), like `toUpperCaseForLocale`. */
export function toLowerCaseForLocale(value: string, locale: string | undefined): string {
  if (!locale) return value.toLowerCase();
  try {
    return value.toLocaleLowerCase(locale);
  } catch {
    return value.toLowerCase();
  }
}

/** The first user-perceived character, or `""` for an empty string. */
export function getFirstGrapheme(value: string): string {
  for (const grapheme of iterateStringGraphemes(value)) return grapheme;
  return "";
}

const UUID_LENGTH = 36;
const TRAILING_UUID =
  /(?:^|-)[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function decodeSlugPart(part: string): string {
  try {
    return decodeURIComponent(part);
  } catch {
    // A stray `%` in a route segment is not worth a 500; read the part as typed.
    return part;
  }
}

/**
 * Splits a `name-id` slug at the last hyphen, or before a trailing UUID, whose own hyphens
 * would otherwise be read as the separator, then URL-decodes each part.
 */
export function splitSlugIntoNameAndId(slug: string | null | undefined): {
  name: string;
  id: string;
} {
  const raw = String(slug ?? "");
  const separatorIndex = TRAILING_UUID.test(raw)
    ? raw.length - UUID_LENGTH - 1
    : raw.lastIndexOf("-");
  return {
    name: separatorIndex > 0 ? decodeSlugPart(raw.slice(0, separatorIndex)) : "",
    id: decodeSlugPart(raw.slice(separatorIndex + 1)),
  };
}
