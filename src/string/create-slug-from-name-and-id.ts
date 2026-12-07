/**
 * Builds a `name-id` URL slug, with the id kept last and unmodified so {@link extractIdFromSlug} can recover it.
 *
 * A canonical UUID id is recovered whole; any other id must not contain `-`, because the
 * last hyphen separates it from the name.
 *
 * @example createSlugFromNameAndId(" Summer  Fête! ", "a1b2") // "summer-fete-a1b2"
 */
export function createSlugFromNameAndId(name: string, id: string): string {
  const slug = name
    .normalize("NFKD") // so "Fête" degrades to "Fete" rather than losing the vowel
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug ? `${slug}-${id}` : id;
}
