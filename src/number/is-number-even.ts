/**
 * Checks whether a number is an even integer. Fractions, `NaN`, ±Infinity, `null` and
 * `undefined` are neither odd nor even, so they return `false`.
 *
 * @example isNumberEven(4) // true
 * @example isNumberEven(null) // false
 */
export function isNumberEven(value: number | null | undefined): boolean {
  return (
    typeof value === "number" && Number.isInteger(value) && Math.abs(value % 2) === 0
  );
}
