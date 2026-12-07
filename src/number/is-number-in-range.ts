import { readNumberRangeBounds } from "./_shared.js";

export interface IsNumberInRangeOptions {
  /** Inclusive; `null` or unset leaves this side open. Swapped with a smaller `max`. */
  min?: number | null;
  /** Inclusive; `null` or unset leaves this side open. Swapped with a larger `min`. */
  max?: number | null;
}

/**
 * Checks whether a number lies within an inclusive range. A missing bound leaves that
 * side open, and inverted bounds are swapped. `NaN` as the value or a bound, `null` and
 * `undefined` return `false`.
 *
 * @example isNumberInRange(5, { min: 1, max: 10 }) // true
 */
export function isNumberInRange(
  value: number | null | undefined,
  options?: IsNumberInRangeOptions | null,
): boolean {
  if (typeof value !== "number") return false;
  const { lower, upper } = readNumberRangeBounds(options?.min, options?.max);
  return value >= lower && value <= upper;
}
