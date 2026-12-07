/**
 * Checks whether a number is below zero; `-0`, `NaN`, `null` and `undefined` are not.
 *
 * @example isNumberNegative(-5) // true
 */
export function isNumberNegative(value: number | null | undefined): boolean {
  return typeof value === "number" && value < 0;
}
