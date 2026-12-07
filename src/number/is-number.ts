/**
 * Checks whether a value is a finite number, so `NaN`, ±Infinity and numeric strings fail.
 *
 * @example isNumber(Number.NaN) // false
 */
export function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}
