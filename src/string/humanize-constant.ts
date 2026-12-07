import { toLowerCaseForLocale } from "./_shared.js";
import { capitalizeString } from "./capitalize-string.js";

export interface HumanizeConstantOptions {
  /** Casing rules, such as "tr"; none or an invalid one gives locale-free casing. */
  locale?: string;
}

/**
 * Turns a CONSTANT_NAME into a sentence-cased label: "ARTS_AND_CULTURE" → "Arts and culture".
 *
 * Only the first word is capitalized, which reads correctly inside a sentence or a form field.
 * Runs of underscores and spaces become one space and the ends are trimmed. `locale` applies
 * its casing rules ("İZMİR" → "İzmir" for `"tr"`); without one the casing is
 * locale-independent. `null` and `undefined` read as `""`.
 *
 * @example humanizeConstant("ARTS_AND_CULTURE") // "Arts and culture"
 */
export function humanizeConstant(
  value: string | null | undefined,
  options: HumanizeConstantOptions | null = {},
): string {
  const locale = options?.locale;
  return capitalizeString(
    toLowerCaseForLocale(String(value ?? ""), locale)
      .replace(/[_\s]+/g, " ")
      .trim(),
    { locale },
  );
}
