import { clampFractionDigits, createNumberFormat } from "./_shared.js";
import { isNumber } from "./is-number.js";

/**
 * Formats a number with a fixed number of decimal places, ungrouped with en-US digits,
 * rounding half away from zero (`1.005` to 2 places is `"1.01"`), and never as `"-0.00"`.
 * Returns `""` for a missing or non-finite value, and clamps `decimals` to 0–100 instead
 * of throwing.
 *
 * @example formatNumberToDecimal(3.14159, 2) // "3.14"
 */
export function formatNumberToDecimal(
  value: number | null | undefined,
  decimals: number,
): string {
  if (!isNumber(value)) return "";
  const digits = clampFractionDigits(decimals, 0);
  return (
    createNumberFormat("en-US", {
      useGrouping: false,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })?.format(value) ?? ""
  );
}
