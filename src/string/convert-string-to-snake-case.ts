import { splitWords } from "./_shared.js";

/**
 * Converts a string to snake_case, keeping digits attached to their word ("v2 Rollout" becomes "v2_rollout").
 *
 * Words split on spaces, punctuation and camelCase humps in any script; an acronym's plural
 * stays one word ("userIDs" → "user_ids"). Returns `""` when there are no words.
 *
 * @example convertStringToSnakeCase("HelloWorld") // "hello_world"
 */
export function convertStringToSnakeCase(value: string | null | undefined): string {
  return splitWords(String(value ?? ""))
    .join("_")
    .toLowerCase();
}
