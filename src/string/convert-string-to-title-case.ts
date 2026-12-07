import { splitWords, toLowerCaseForLocale } from "./_shared.js";
import { capitalizeString } from "./capitalize-string.js";

export interface ConvertStringToTitleCaseOptions {
  /** Casing rules, such as "tr"; none or an invalid one gives locale-free casing. */
  locale?: string;
}

/**
 * Title-cases an identifier or phrase word by word: "user.first_name" becomes "User First Name".
 *
 * Words split on spaces, punctuation and camelCase humps, and the rest of each word is
 * lower-cased, so "McDonald" becomes "Mc Donald": use `capitalizeString` per word for a name.
 * `locale` applies its casing rules ("istanbul" → "İstanbul" for `"tr"`); without one the
 * casing is locale-independent. Returns `""` when there are no words.
 *
 * @example convertStringToTitleCase("helloWorld") // "Hello World"
 */
export function convertStringToTitleCase(
  value: string | null | undefined,
  options: ConvertStringToTitleCaseOptions | null = {},
): string {
  const locale = options?.locale;
  return splitWords(String(value ?? ""))
    .map((word) => capitalizeString(toLowerCaseForLocale(word, locale), { locale }))
    .join(" ");
}
