import { getMillisElapsed, readValidDate } from "./_shared.js";

/**
 * Milliseconds from a date until now, or 0 while it is still ahead. `NaN` for an Invalid
 * Date or `null`.
 *
 * @example getMillisSinceDate(new Date(Date.now() - 90_000)) // 90000
 */
export function getMillisSinceDate(date: Date | null | undefined): number {
  return getMillisElapsed(readValidDate(date));
}
