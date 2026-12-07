import { splitSlugIntoNameAndId } from "./_shared.js";

/**
 * Returns the id from a `name-id` slug — a trailing UUID whole, otherwise the URL-decoded segment after the last hyphen.
 *
 * The inverse of `createSlugFromNameAndId`. An id containing `-` must be a UUID; any other is
 * cut at its last hyphen. A malformed `%` escape is read as typed instead of throwing.
 * Returns `undefined` when there is no id (`""`, `null`, `"name-"`).
 *
 * @example extractIdFromSlug("summer-fete-a1b2") // "a1b2"
 */
export function extractIdFromSlug(slug: string | null | undefined): string | undefined {
  return splitSlugIntoNameAndId(slug).id || undefined;
}
