import { clampFractionDigits, createNumberFormat } from "./_shared.js";
import { isNumber } from "./is-number.js";

/**
 * Formats a number with en-US thousands commas and a fixed number of decimals, none by
 * default, rounding half away from zero and never showing `"-0"`. Returns `""` for a
 * missing or non-finite value, and clamps `decimals` to 0–100 instead of throwing.
 *
 * @example formatNumberWithCommas(1234567.891, 2) // "1,234,567.89"
 */
export function formatNumberWithCommas(
  value: number | null | undefined,
  decimals: number = 0,
): string {
  if (!isNumber(value)) return "";
  const digits = clampFractionDigits(decimals, 0);
  return (
    createNumberFormat("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })?.format(value) ?? ""
  );
}
