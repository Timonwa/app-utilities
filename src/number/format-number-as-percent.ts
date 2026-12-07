import { clampFractionDigits } from "./_shared.js";
import { isNumber } from "./is-number.js";

/**
 * Formats a 0–1 number as a percentage string, to one decimal place by default. Returns
 * `""` for a missing or non-finite value, and clamps `decimals` to 0–100 instead of
 * throwing.
 *
 * @example formatNumberAsPercent(0.123) // "12.3%"
 */
export function formatNumberAsPercent(
  num: number | null | undefined,
  decimals: number = 1,
): string {
  if (!isNumber(num)) return "";
  return `${(num * 100).toFixed(clampFractionDigits(decimals, 1))}%`;
}
