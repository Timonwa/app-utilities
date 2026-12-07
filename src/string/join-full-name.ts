/**
 * Joins a first and last name into one display name, trimming each part and collapsing
 * inner whitespace — the inverse of {@link splitFullName}. A missing part is skipped, so
 * `(null, "Lovelace")` is `"Lovelace"`, never `" Lovelace"`. Joins in the order given;
 * for family-name-first display, pass the parts in that order.
 *
 * @example joinFullName(" Ada ", "Lovelace") // "Ada Lovelace"
 */
export function joinFullName(
  firstName: string | null | undefined,
  lastName: string | null | undefined,
): string {
  return [firstName, lastName]
    .map((part) => String(part ?? "").trim())
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ");
}
