import { roundHalfAwayFromZero } from "./_shared.js";

/**
 * Rounds a number to N decimal places, half away from zero, on the decimal it prints as —
 * so `1.005` rounds to `1.01` and `-0.125` to `-0.13`, where `Math.round(x * 100) / 100`
 * gives `1` and `-0.12`. `NaN` and ±Infinity pass through unchanged.
 *
 * @example roundNumberToDecimal(1.005, 2) // 1.01
 */
export function roundNumberToDecimal(num: number, decimals: number): number {
  return roundHalfAwayFromZero(num, decimals);
}
