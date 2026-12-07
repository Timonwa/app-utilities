import { readValidDate } from "./_shared.js";

/**
 * Checks whether a date falls on today's local calendar day; `false` for an invalid date
 * or `null`.
 *
 * @example isDateToday(new Date()) // true
 */
export function isDateToday(date: Date | null | undefined): boolean {
  const validDate = readValidDate(date);
  if (!validDate) return false;
  const today = new Date();
  return (
    validDate.getFullYear() === today.getFullYear() &&
    validDate.getMonth() === today.getMonth() &&
    validDate.getDate() === today.getDate()
  );
}
