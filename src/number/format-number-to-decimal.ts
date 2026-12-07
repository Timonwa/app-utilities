import { clampFractionDigits } from "./_shared.js";
import { isNumber } from "./is-number.js";

/**
 * Formats a number with a fixed number of decimal places. Returns `""` for a missing or
 * non-finite value, and clamps `decimals` to 0–100 instead of throwing.
 *
 * @example formatNumberToDecimal(3.14159, 2) // "3.14"
 */
export function formatNumberToDecimal(
  num: number | null | undefined,
  decimals: number,
): string {
  if (!isNumber(num)) return "";
  return num.toFixed(clampFractionDigits(decimals, 0));
}
