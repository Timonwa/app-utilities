import { createSlugFromString } from "./create-slug-from-string.js";

/**
 * Builds a `name-id` URL slug that `extractIdFromSlug` and `extractNameFromSlug` can take apart again.
 *
 * The name is slugified like `createSlugFromString` ("Straße" → "strasse") and the id is
 * percent-encoded. An id containing `-` must be a UUID; alphanumeric (Firestore-style) ids
 * and UUIDs round-trip. A missing or empty name or id adds nothing: `("x", "")` is `"x"`.
 *
 * @example createSlugFromNameAndId("Summer Fête!", "a1b2") // "summer-fete-a1b2"
 */
export function createSlugFromNameAndId(
  name: string | null | undefined,
  id: string | null | undefined,
): string {
  return [createSlugFromString(name), encodeURIComponent(String(id ?? ""))]
    .filter(Boolean)
    .join("-");
}
