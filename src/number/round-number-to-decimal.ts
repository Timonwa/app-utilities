import { roundHalfAwayFromZero } from "./_shared.js";

/**
 * Rounds a number to N decimal places, half away from zero, on the decimal it prints as —
 * so `1.005` rounds to `1.01` and `-0.125` to `-0.13`, where `Math.round(x * 100) / 100`
 * gives `1` and `-0.12`. Negative places round to tens, hundreds and so on; a huge count
 * leaves the value as it is. `NaN` and ±Infinity pass through; a non-number or non-finite
 * places give `NaN`.
 *
 * @example roundNumberToDecimal(1.005, 2) // 1.01
 */
export function roundNumberToDecimal(
  value: number | null | undefined,
  decimals: number | null | undefined,
): number {
  return roundHalfAwayFromZero(value, decimals);
}
