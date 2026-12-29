import { getMillisLeft, readValidDate } from "./_shared.js";

/**
 * Whole seconds from now until a date, or 0 once it has passed. Rounds up, so it reaches
 * 0 only when the moment arrives. `NaN` for an Invalid Date or `null`.
 *
 * @example getSecondsUntilDate(new Date(Date.now() + 90_000)) // 90
 */
export function getSecondsUntilDate(date: Date | null | undefined): number {
  return Math.ceil(getMillisLeft(readValidDate(date)) / 1000);
}
