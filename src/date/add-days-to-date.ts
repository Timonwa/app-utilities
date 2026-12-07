import { addDaysInLocalTime } from "./_shared.js";

/**
 * Adds calendar days to a date on the runtime's local calendar, keeping the time of day
 * across DST; a fraction then adds that share of 24 hours (1.5 is a day and 12 hours).
 * Invalid Date for `null`.
 *
 * @example addDaysToDate(new Date(2024, 0, 1), 5).toDateString() // "Sat Jan 06 2024"
 */
export function addDaysToDate(date: Date | null | undefined, days: number): Date {
  return addDaysInLocalTime(date, days);
}
