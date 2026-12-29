import { getMillisElapsed, readMillis } from "./_shared.js";

/**
 * Whole seconds from a millis timestamp until now, or 0 while it is still ahead. Rounds
 * down, so a second counts only once it is complete. `NaN` for `null`, `NaN` or millis
 * beyond a Date's range.
 *
 * @example getSecondsSinceMillis(Date.now() - 90_000) // 90
 */
export function getSecondsSinceMillis(millis: number | null | undefined): number {
  return Math.floor(getMillisElapsed(readMillis(millis)) / 1000);
}
