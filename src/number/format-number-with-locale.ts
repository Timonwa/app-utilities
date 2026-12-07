import { createNumberFormat } from "./_shared.js";
import { isNumber } from "./is-number.js";

/**
 * Formats a number with a locale's separators, en-US by default, passing any
 * `Intl.NumberFormatOptions` through. Returns `""` for a missing or non-finite value or
 * options Intl rejects; an invalid locale falls back to the runtime's.
 *
 * @example formatNumberWithLocale(1234567.89, "de-DE") // "1.234.567,89"
 */
export function formatNumberWithLocale(
  num: number | null | undefined,
  locale: string = "en-US",
  options?: Intl.NumberFormatOptions,
): string {
  if (!isNumber(num)) return "";
  return createNumberFormat(locale, options ?? {})?.format(num) ?? "";
}
