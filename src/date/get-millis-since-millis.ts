import { getMillisElapsed, readMillis } from "./_shared.js";

/**
 * Milliseconds from a millis timestamp until now, or 0 while it is still ahead. `NaN` for
 * `null`, `NaN` or millis beyond a Date's range.
 *
 * @example getMillisSinceMillis(Date.now() - 90_000) // 90000
 */
export function getMillisSinceMillis(millis: number | null | undefined): number {
  return getMillisElapsed(readMillis(millis));
}
