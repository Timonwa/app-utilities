import { addYears } from "date-fns";

/**
 * Adds years, clamping Feb 29 to Feb 28 in a non-leap target year rather than
 * overflowing to Mar 1. Uses the runtime's local time zone; Invalid Date for `null`.
 *
 * @example addYearsToDate(new Date(2024, 1, 29), 1).toDateString() // "Fri Feb 28 2025"
 */
export function addYearsToDate(date: Date | null | undefined, years: number): Date {
  return addYears(date ?? Number.NaN, years);
}
