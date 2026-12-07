/**
 * Checks whether a number is an odd integer. Fractions, `NaN`, ±Infinity, `null` and
 * `undefined` are neither odd nor even, so they return `false`.
 *
 * @example isNumberOdd(5) // true
 * @example isNumberOdd(2.5) // false
 */
export function isNumberOdd(value: number | null | undefined): boolean {
  return (
    typeof value === "number" && Number.isInteger(value) && Math.abs(value % 2) === 1
  );
}
