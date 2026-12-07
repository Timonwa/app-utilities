/**
 * Checks whether a number is above zero; `0`, `NaN`, `null` and `undefined` are not.
 *
 * @example isNumberPositive(5) // true
 */
export function isNumberPositive(value: number | null | undefined): boolean {
  return typeof value === "number" && value > 0;
}
