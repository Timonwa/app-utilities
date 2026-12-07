import { calculatePercentOfValue } from "./_shared.js";

/**
 * Returns the given percentage of a total, multiplying before dividing so whole results
 * stay whole (`7` per cent of `100` is `7`, not `7.000000000000001`). Unrounded and
 * unclamped: over 100 or below 0 is applied as given.
 *
 * @example calculateNumberFromPercentage(25, 80) // 20
 */
export function calculateNumberFromPercentage(percentage: number, total: number): number {
  return calculatePercentOfValue(total, percentage);
}
