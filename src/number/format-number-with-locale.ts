import { createNumberFormat } from "./_shared.js";
import { isNumber } from "./is-number.js";

export interface FormatNumberWithLocaleOptions extends Intl.NumberFormatOptions {
  /** Defaults to the runtime's; an invalid one falls back to it. */
  locale?: string;
}

/**
 * Formats a number with a locale's separators, passing every other option to
 * `Intl.NumberFormat`. The locale defaults to the runtime's (pass one for server
 * rendering), and an invalid one falls back to it. A value that rounds to zero shows no
 * minus unless `signDisplay` says otherwise. Returns `""` for a missing or non-finite
 * value or options Intl rejects.
 *
 * @example formatNumberWithLocale(1234567.89, { locale: "de-DE" }) // "1.234.567,89"
 */
export function formatNumberWithLocale(
  value: number | null | undefined,
  options?: FormatNumberWithLocaleOptions | null,
): string {
  if (!isNumber(value)) return "";
  const { locale, ...formatOptions } = options ?? {};
  return createNumberFormat(locale, formatOptions)?.format(value) ?? "";
}
