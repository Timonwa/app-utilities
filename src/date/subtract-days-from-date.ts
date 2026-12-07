import { addDaysToDate } from "./add-days-to-date.js";

/**
 * Subtracts calendar days from a Date on the runtime's local calendar, keeping the time
 * of day across DST; a fraction then subtracts that share of 24 hours. Invalid Date for
 * `null`.
 *
 * @example subtractDaysFromDate(new Date(2024, 0, 15), 5).toDateString() // "Wed Jan 10 2024"
 */
export function subtractDaysFromDate(date: Date | null | undefined, days: number): Date {
  return addDaysToDate(date, -days);
}
