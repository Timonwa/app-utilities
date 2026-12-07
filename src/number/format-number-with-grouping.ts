import { clampFractionDigits, createNumberFormat } from "./_shared.js";
import { isNumber } from "./is-number.js";

export interface FormatNumberWithGroupingOptions {
  /** Defaults to "en-US"; an invalid one falls back to the runtime's. */
  locale?: string;
}

/**
 * Formats a number with thousands separators and a fixed number of decimals, none by
 * default, rounding half away from zero and never showing `"-0"`. `locale` defaults to
 * "en-US" (commas); an invalid one falls back to the runtime's, and for other Intl options
 * use `formatNumberWithLocale`. Returns `""` for a missing or non-finite value, and clamps
 * `decimals` to 0–100 instead of throwing.
 *
 * @example formatNumberWithGrouping(1234567.891, 2) // "1,234,567.89"
 */
export function formatNumberWithGrouping(
  value: number | null | undefined,
  decimals: number = 0,
  options?: FormatNumberWithGroupingOptions | null,
): string {
  if (!isNumber(value)) return "";
  const digits = clampFractionDigits(decimals, 0);
  return (
    createNumberFormat(options?.locale ?? "en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })?.format(value) ?? ""
  );
}
