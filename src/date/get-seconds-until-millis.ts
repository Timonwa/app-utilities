import { getMillisLeft, readMillis } from "./_shared.js";

/**
 * Whole seconds from now until a millis timestamp, or 0 once it has passed. Rounds up, so
 * it reaches 0 only when the moment arrives. `NaN` for `null`, `NaN` or millis beyond a
 * Date's range.
 *
 * @example getSecondsUntilMillis(Date.now() + 90_000) // 90
 */
export function getSecondsUntilMillis(millis: number | null | undefined): number {
  return Math.ceil(getMillisLeft(readMillis(millis)) / 1000);
}
