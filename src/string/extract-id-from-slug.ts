import { splitSlugIntoNameAndId } from "./_shared.js";

/**
 * Returns the id from a `name-id` slug: a trailing UUID whole, otherwise the segment after the last hyphen.
 *
 * The slug is URL-decoded first; a malformed `%` escape is read as typed instead of throwing,
 * and `null` or `undefined` read as `""`. Ids other than a canonical UUID must not contain `-`.
 *
 * @example extractIdFromSlug("summer-fete-a1b2") // "a1b2"
 * @example extractIdFromSlug("summer-fete-3f2504e0-4f89-11d3-9a0c-0305e82c3301") // "3f2504e0-4f89-11d3-9a0c-0305e82c3301"
 */
export function extractIdFromSlug(slug: string | null | undefined): string {
  return splitSlugIntoNameAndId(slug).id;
}
