import { createSlugFromString } from "./create-slug-from-string.js";

/**
 * Builds a `name-id` URL slug that `extractIdFromSlug` and `extractNameFromSlug` can take apart again.
 *
 * The name is slugified like `createSlugFromString` ("Straße" → "strasse") and the id is
 * percent-encoded. An id containing `-` must be a UUID; alphanumeric and UUID ids round-trip.
 * A missing name gives the bare id. A missing or empty id returns `""`, since a name alone
 * would be read back as its last word being the id.
 *
 * @example createSlugFromNameAndId("Summer Fête!", "a1b2") // "summer-fete-a1b2"
 */
export function createSlugFromNameAndId(
  name: string | null | undefined,
  id: string | null | undefined,
): string {
  const encodedId = encodeURIComponent(String(id ?? ""));
  if (!encodedId) return "";
  return [createSlugFromString(name), encodedId].filter(Boolean).join("-");
}
