import { addYearsToDate } from "./add-years-to-date.js";

/**
 * Subtracts calendar years from a Date, clamping Feb 29 to Feb 28 in a non-leap target
 * year. Uses the runtime's local time zone; Invalid Date for `null`.
 *
 * @example subtractYearsFromDate(new Date(2024, 1, 29), 1).toDateString() // "Tue Feb 28 2023"
 */
export function subtractYearsFromDate(
  date: Date | null | undefined,
  years: number,
): Date {
  return addYearsToDate(date, -years);
}
