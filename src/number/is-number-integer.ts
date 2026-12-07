/**
 * Checks whether a number is an integer; `NaN`, ±Infinity, `null` and `undefined` are not.
 *
 * @example isNumberInteger(5.5) // false
 */
export function isNumberInteger(value: number | null | undefined): boolean {
  return Number.isInteger(value);
}
