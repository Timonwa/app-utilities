import { getFirstGrapheme, toUpperCaseForLocale } from "./_shared.js";

export interface CapitalizeStringOptions {
  /** Casing rules, such as "tr"; none or an invalid one gives locale-free casing. */
  locale?: string;
}

/**
 * Upper-cases the first character and leaves the rest alone, so "McDonald" stays "McDonald".
 *
 * Unlike es-toolkit's `capitalize`, the remainder is never lower-cased. A first letter whose
 * capital is more than one letter ("ß" → "SS", "ﬁ" → "FI") is kept as written. `locale`
 * applies its casing rules ("istanbul" → "İstanbul" for `"tr"`); without one, or with an
 * invalid one, the casing is locale-independent. `null` and `undefined` read as `""`.
 *
 * @example capitalizeString("élan") // "Élan"
 */
export function capitalizeString(
  value: string | null | undefined,
  options: CapitalizeStringOptions | null = {},
): string {
  const text = String(value ?? "");
  const first = getFirstGrapheme(text);
  const capital = toUpperCaseForLocale(first, options?.locale);
  const isOneCharacter = getFirstGrapheme(capital) === capital;
  return (isOneCharacter ? capital : first) + text.slice(first.length);
}
