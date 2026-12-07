export interface CreateSlugFromStringOptions {
  maxLength?: number;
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

function truncateSlug(slug: string, maxLength: number): string {
  if (slug.length <= maxLength) return slug;
  const lastBreak = slug.slice(0, maxLength + 1).lastIndexOf("-");
  const cut = lastBreak > 0 ? slug.slice(0, lastBreak) : slug.slice(0, maxLength);
  return cut.replace(/-$/, "");
}

/**
 * A lowercase, hyphenated URL slug from any text: accents folded ("Fête" → "fete"),
 * apostrophes dropped ("Don't" → "dont"), other punctuation runs one hyphen. `maxLength`
 * cuts at the last whole word that fits. Scripts with no ASCII form (Cyrillic, CJK) are
 * dropped, so the result can be `""` — fall back to an id.
 *
 * @example createSlugFromString("Summer Fête: Don't Miss It!") // "summer-fete-dont-miss-it"
 */
export function createSlugFromString(
  text: string,
  options: CreateSlugFromStringOptions = {},
): string {
  const slug = String(text ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[ßæœøđðłþı]/g, (letter) => UNDECOMPOSABLE_LETTERS[letter] ?? letter)
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const { maxLength } = options;
  return maxLength !== undefined && Number.isInteger(maxLength) && maxLength > 0
    ? truncateSlug(slug, maxLength)
    : slug;
}
