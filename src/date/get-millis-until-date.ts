import { getMillisLeft, readValidDate } from "./_shared.js";

/**
 * Milliseconds from now until a date, or 0 once it has passed. `NaN` for an Invalid Date
 * or `null`.
 *
 * @example getMillisUntilDate(new Date(Date.now() + 90_000)) // 90000
 */
export function getMillisUntilDate(date: Date | null | undefined): number {
  return getMillisLeft(readValidDate(date));
}
