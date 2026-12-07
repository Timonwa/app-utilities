import { getFirstGrapheme } from "./_shared.js";

/**
 * Upper-cases the first character and leaves the rest alone, so "McDonald" stays "McDonald".
 *
 * Unlike es-toolkit's `capitalize`, the remainder is never lower-cased. A first letter whose
 * capital is more than one letter ("ß" → "SS", "ﬁ" → "FI") is kept as written rather than
 * changing the word. `null` and `undefined` read as `""`.
 *
 * @example capitalizeString("élan") // "Élan"
 */
export function capitalizeString(value: string | null | undefined): string {
  const text = String(value ?? "");
  const first = getFirstGrapheme(text);
  const capital = first.toUpperCase();
  const isOneCharacter = getFirstGrapheme(capital) === capital;
  return (isOneCharacter ? capital : first) + text.slice(first.length);
}
