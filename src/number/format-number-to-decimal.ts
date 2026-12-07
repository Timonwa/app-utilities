import { clampFractionDigits, createNumberFormat } from "./_shared.js";
import { isNumber } from "./is-number.js";

export interface FormatNumberToDecimalOptions {
  /** Defaults to "en-US"; an invalid one falls back to the runtime's. */
  locale?: string;
}

/**
 * Formats a number with a fixed number of decimal places, ungrouped, rounding half away
 * from zero (`1.005` to 2 places is `"1.01"`), and never as `"-0.00"`. `locale` sets the
 * decimal mark and digits, defaulting to "en-US"; an invalid one falls back to the
 * runtime's. Returns `""` for a missing or non-finite value, and clamps `decimals` to
 * 0–100 instead of throwing.
 *
 * @example formatNumberToDecimal(3.14159, 2) // "3.14"
 */
export function formatNumberToDecimal(
  value: number | null | undefined,
  decimals: number,
  options?: FormatNumberToDecimalOptions | null,
): string {
  if (!isNumber(value)) return "";
  const digits = clampFractionDigits(decimals, 0);
  return (
    createNumberFormat(options?.locale ?? "en-US", {
      useGrouping: false,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })?.format(value) ?? ""
  );
}
