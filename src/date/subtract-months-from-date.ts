import { addMonthsToDate } from "./add-months-to-date.js";

/**
 * Subtracts calendar months from a Date, clamping to the last day when the target month
 * is shorter. Uses the runtime's local time zone; Invalid Date for `null`.
 *
 * @example subtractMonthsFromDate(new Date(2024, 2, 31), 1).toDateString() // "Thu Feb 29 2024"
 */
export function subtractMonthsFromDate(
  date: Date | null | undefined,
  months: number,
): Date {
  return addMonthsToDate(date, -months);
}
