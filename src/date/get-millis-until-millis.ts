import { getMillisLeft, readMillis } from "./_shared.js";

/**
 * Milliseconds from now until a millis timestamp, or 0 once it has passed. `NaN` for
 * `null`, `NaN` or millis beyond a Date's range.
 *
 * @example getMillisUntilMillis(Date.now() + 90_000) // 90000
 */
export function getMillisUntilMillis(millis: number | null | undefined): number {
  return getMillisLeft(readMillis(millis));
}
