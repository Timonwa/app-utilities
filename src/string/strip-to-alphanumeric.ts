/**
 * Reduces a string to lowercase ASCII letters and digits, for use as a comparison key.
 *
 * Lossy on purpose — "O'Brien", "obrien" and "O Brien" all collapse to the same key, so
 * they compare equal. ASCII only: any other letter is dropped ("café" → "caf"), so never
 * use it on non-English text or store the result as the value.
 *
 * @example stripToAlphanumeric("O'Brien-Smith") // "obriensmith"
 */
export function stripToAlphanumeric(value: string | null | undefined): string {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}
