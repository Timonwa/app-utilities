import { getFirstGrapheme, toUpperCaseForLocale } from "./_shared.js";

export interface GetInitialsFromNameOptions {
  /** Casing rules, such as "tr"; none or an invalid one gives locale-free casing. */
  locale?: string;
}

const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;

function getWordInitial(word: string, locale: string | undefined): string {
  const match = LETTER_OR_DIGIT.exec(word);
  if (!match) return "";
  // Only the capital's first letter, so "ß" gives "S", not "SS".
  return getFirstGrapheme(
    toUpperCaseForLocale(getFirstGrapheme(word.slice(match.index)), locale),
  );
}

/**
 * Up to two initials from a name — the first letter of its first and last words, uppercased.
 *
 * "Ada King Lovelace" → "AL", "Cher" → "C". Leading punctuation is skipped, letters outside
 * ASCII survive ("Émile Zola" → "ÉZ"), a two-letter capital gives its first ("ßeta" → "S"),
 * and a name with no letter or digit returns `""`. `locale` applies its casing rules
 * ("ışıl ince" → "Iİ" for `"tr"`); without one the casing is locale-independent.
 *
 * @example getInitialsFromName("Ada King Lovelace") // "AL"
 */
export function getInitialsFromName(
  name: string | null | undefined,
  options: GetInitialsFromNameOptions | null = {},
): string {
  const locale = options?.locale;
  const initials = String(name ?? "")
    .normalize("NFC")
    .trim()
    .split(/\s+/)
    .map((word) => getWordInitial(word, locale))
    .filter(Boolean);
  const first = initials[0] ?? "";
  const last = initials.length > 1 ? (initials[initials.length - 1] ?? "") : "";
  return first + last;
}
