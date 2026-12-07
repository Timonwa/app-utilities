import { splitSlugIntoNameAndId } from "./_shared.js";

/**
 * Returns the name from a `name-id` slug — everything before the id, URL-decoded, with hyphens turned into spaces.
 *
 * The id is a trailing UUID whole, otherwise the segment after the last hyphen, so an id
 * containing `-` must be a UUID. A malformed `%` escape is read as typed instead of
 * throwing. Returns `undefined` when the slug has no name part (`"a1b2"`, `""`, `null`).
 *
 * @example extractNameFromSlug("summer-fete-a1b2") // "summer fete"
 */
export function extractNameFromSlug(slug: string | null | undefined): string | undefined {
  return splitSlugIntoNameAndId(slug).name.replaceAll("-", " ") || undefined;
}
