import { splitWords } from "./_shared.js";
import { capitalizeString } from "./capitalize-string.js";

/**
 * Title-cases an identifier or phrase word by word: "user.first_name" becomes "User First Name".
 *
 * Words split on spaces, punctuation and camelCase humps, and the rest of each word is
 * lower-cased. That suits identifiers, not names: "McDonald" becomes "Mc Donald", so use
 * `capitalizeString` per word for a name. Returns `""` when there are no words.
 *
 * @example convertStringToTitleCase("helloWorld") // "Hello World"
 */
export function convertStringToTitleCase(value: string | null | undefined): string {
  return splitWords(String(value ?? ""))
    .map((word) => capitalizeString(word.toLowerCase()))
    .join(" ");
}
