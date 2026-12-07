import { splitWords } from "./_shared.js";
import { capitalizeString } from "./capitalize-string.js";

/**
 * Converts a string to camelCase, keeping digits attached to their word ("v2 rollout" becomes "v2Rollout").
 *
 * Words split on spaces, punctuation and camelCase humps in any script; an acronym's plural
 * stays one word ("userIDs" → "userIds"). Returns `""` when there are no words.
 *
 * @example convertStringToCamelCase("Hello wörld") // "helloWörld"
 */
export function convertStringToCamelCase(value: string | null | undefined): string {
  return splitWords(String(value ?? ""))
    .map((word, index) =>
      index === 0 ? word.toLowerCase() : capitalizeString(word.toLowerCase()),
    )
    .join("");
}
