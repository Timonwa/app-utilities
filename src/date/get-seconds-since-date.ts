import { getMillisElapsed, readValidDate } from "./_shared.js";

/**
 * Whole seconds from a date until now, or 0 while it is still ahead. Rounds down, so a
 * second counts only once it is complete. `NaN` for an Invalid Date or `null`.
 *
 * @example getSecondsSinceDate(new Date(Date.now() - 90_000)) // 90
 */
export function getSecondsSinceDate(date: Date | null | undefined): number {
  return Math.floor(getMillisElapsed(readValidDate(date)) / 1000);
}
