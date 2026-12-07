/**
 * Collapses every run of whitespace into a single space and trims the ends; `null` and
 * `undefined` read as `""`.
 *
 * @example normalizeStringWhitespace("hello    world ") // "hello world"
 */
export function normalizeStringWhitespace(value: string | null | undefined): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
}
