import { getFirstGrapheme } from "./_shared.js";

const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;

function getWordInitial(word: string): string {
  const match = LETTER_OR_DIGIT.exec(word);
  if (!match) return "";
  // Only the capital's first letter, so "ß" gives "S", not "SS".
  return getFirstGrapheme(getFirstGrapheme(word.slice(match.index)).toUpperCase());
}

/**
 * Up to two initials from a name — the first letter of its first and last words, uppercased.
 *
 * "Ada King Lovelace" → "AL", "Cher" → "C". Leading punctuation is skipped ("(Ada)" reads as
 * "A"), letters outside ASCII survive ("Émile Zola" → "ÉZ"), a capital that is two letters
 * gives its first ("ßeta" → "S"), and a name with no letter or digit returns `""`.
 *
 * @example getInitialsFromName("Ada King Lovelace") // "AL"
 */
export function getInitialsFromName(name: string | null | undefined): string {
  const initials = String(name ?? "")
    .normalize("NFC")
    .trim()
    .split(/\s+/)
    .map(getWordInitial)
    .filter(Boolean);
  const first = initials[0] ?? "";
  const last = initials.length > 1 ? (initials[initials.length - 1] ?? "") : "";
  return first + last;
}
