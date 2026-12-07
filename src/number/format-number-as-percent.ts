import { clampFractionDigits, createNumberFormat } from "./_shared.js";
import { isNumber } from "./is-number.js";

/**
 * Formats a 0–1 number as an ungrouped en-US percentage string, to one decimal place by
 * default, rounding half away from zero (`0.01005` to 2 places is `"1.01%"`), and never
 * as `"-0.0%"`. Returns `""` for a missing or non-finite value, and clamps `decimals` to
 * 0–100 instead of throwing.
 *
 * @example formatNumberAsPercent(0.123) // "12.3%"
 */
export function formatNumberAsPercent(
  value: number | null | undefined,
  decimals: number = 1,
): string {
  if (!isNumber(value)) return "";
  const digits = clampFractionDigits(decimals, 1);
  // Intl scales by 100 in decimal, where `toFixed` rounded the binary value.
  return (
    createNumberFormat("en-US", {
      style: "percent",
      useGrouping: false,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })?.format(value) ?? ""
  );
}
