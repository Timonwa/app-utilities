import { splitSlugIntoNameAndId } from "./_shared.js";

/**
 * Returns the name from a `name-id` slug, everything before the id, with hyphens turned into spaces.
 *
 * The id is a trailing UUID whole, otherwise the segment after the last hyphen. The slug is
 * URL-decoded first; a malformed `%` escape is read as typed instead of throwing, and `null`
 * or `undefined` read as `""`. Ids other than a canonical UUID must not contain `-`.
 *
 * @example extractNameFromSlug("summer-fete-a1b2") // "summer fete"
 */
export function extractNameFromSlug(slug: string | null | undefined): string {
  return splitSlugIntoNameAndId(slug).name.split("-").join(" ");
}
