const FIRST_LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;

/**
 * Up to two initials from a name — the first letter of its first and last words,
 * uppercased: "Ada King Lovelace" → "AL", "Cher" → "C". Leading punctuation is skipped
 * ("(Ada)" reads as "A"), letters outside ASCII survive ("Émile Zola" → "ÉZ"), and a name
 * with no letter or digit returns `""`.
 *
 * @example getInitialsFromName("Ada King Lovelace") // "AL"
 */
export function getInitialsFromName(name: string): string {
  const initials = String(name ?? "")
    .normalize("NFC")
    .trim()
    .split(/\s+/)
    .map((word) => FIRST_LETTER_OR_DIGIT.exec(word)?.[0] ?? "")
    .filter(Boolean);
  const first = initials[0] ?? "";
  const last = initials.length > 1 ? (initials[initials.length - 1] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}
