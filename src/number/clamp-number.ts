import { readNumberRangeBounds } from "./_shared.js";

export interface ClampNumberOptions {
  /** Inclusive; `null` or unset leaves this side open. Swapped with a smaller `max`. */
  min?: number | null;
  /** Inclusive; `null` or unset leaves this side open. Swapped with a larger `min`. */
  max?: number | null;
}

/**
 * Clamps a number into an inclusive range. A missing bound leaves that side open, and
 * inverted bounds are swapped, since `{ min: 10, max: 0 }` names the same range. `NaN` as
 * the value or a bound gives `NaN`.
 *
 * @example clampNumber(15, { min: 0, max: 10 }) // 10
 */
export function clampNumber(value: number, options?: ClampNumberOptions | null): number {
  const { lower, upper } = readNumberRangeBounds(options?.min, options?.max);
  if (Number.isNaN(value) || Number.isNaN(lower) || Number.isNaN(upper))
    return Number.NaN;
  return Math.min(Math.max(value, lower), upper);
}
