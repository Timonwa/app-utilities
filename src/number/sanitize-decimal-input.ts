import { readLocaleNumberSeparators } from "./_shared.js";

export interface SanitizeDecimalInputOptions {
  /**
   * Sets the decimal mark the output keeps. Defaults to "en-US"; an invalid one falls
   * back to the runtime's.
   */
  locale?: string;
}

/**
 * Strips a numeric-input string down to ASCII digits and the first decimal mark, written
 * as the locale's ("," for de-DE, so "1.234,5" is "1234,5"). `locale` defaults to "en-US";
 * "." also reads as the decimal mark where it isn't the group mark. `null` and
 * `undefined` read as empty.
 *
 * @example sanitizeDecimalInput("$1,2.3.4") // "12.34"
 */
export function sanitizeDecimalInput(
  input: string | null | undefined,
  options?: SanitizeDecimalInputOptions | null,
): string {
  const { group, decimal } = readLocaleNumberSeparators(options?.locale ?? "en-US");
  const dotIsDecimal = group !== ".";
  let sanitized = "";
  let hasDecimal = false;
  for (const character of String(input ?? "")) {
    if (character >= "0" && character <= "9") {
      sanitized += character;
    } else if (
      !hasDecimal &&
      (character === decimal || (dotIsDecimal && character === "."))
    ) {
      sanitized += decimal;
      hasDecimal = true;
    }
  }
  return sanitized;
}
