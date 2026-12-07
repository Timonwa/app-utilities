import { splitWords } from "./_shared.js";

/**
 * Converts a string to kebab-case, keeping digits attached to their word ("v2 Rollout" becomes "v2-rollout").
 *
 * Words split on spaces, punctuation and camelCase humps in any script; an acronym's plural
 * stays one word ("userIDs" → "user-ids"). Returns `""` when there are no words.
 *
 * @example convertStringToKebabCase("getUserIDs") // "get-user-ids"
 */
export function convertStringToKebabCase(value: string | null | undefined): string {
  return splitWords(String(value ?? ""))
    .join("-")
    .toLowerCase();
}
