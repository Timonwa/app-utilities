import { foldToLowercaseAscii, splitWords } from "./_shared.js";

/**
 * Converts a string to UPPER_SNAKE_CASE in ASCII, the form of an environment variable or a constant.
 *
 * Accents fold ("wörld" → "WORLD", "Straße" → "STRASSE") and digits stay attached to their
 * word ("v2 rollout" → "V2_ROLLOUT"). Letters with no ASCII form (Cyrillic, CJK) are dropped,
 * and a word left empty adds no underscore. Returns `""` when there are no words.
 *
 * @example convertStringToUpperSnakeCase("hello wörld") // "HELLO_WORLD"
 */
export function convertStringToUpperSnakeCase(value: string | null | undefined): string {
  return splitWords(String(value ?? ""))
    .map((word) =>
      foldToLowercaseAscii(word)
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, ""),
    )
    .filter(Boolean)
    .join("_");
}
