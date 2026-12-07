import { capitalizeString } from "./capitalize-string.js";

/**
 * Turns a CONSTANT_NAME into a sentence-cased label: "ARTS_AND_CULTURE" → "Arts and culture".
 *
 * Only the first word is capitalized, which reads correctly inside a sentence or a form
 * field, unlike title case. Runs of underscores and spaces become one space and the ends are
 * trimmed. `null` and `undefined` read as `""`.
 *
 * @example humanizeConstant("ARTS_AND_CULTURE") // "Arts and culture"
 */
export function humanizeConstant(value: string | null | undefined): string {
  return capitalizeString(
    String(value ?? "")
      .toLowerCase()
      .replace(/[_\s]+/g, " ")
      .trim(),
  );
}
