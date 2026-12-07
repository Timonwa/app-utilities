import { readValidDate } from "./_shared.js";

/**
 * Checks whether a date is strictly in the past; `false` for an Invalid Date or `null`.
 *
 * @example isDateInPast(new Date("2020-01-01T00:00:00Z")) // true
 */
export function isDateInPast(date: Date | null | undefined): boolean {
  const validDate = readValidDate(date);
  return validDate !== null && validDate.getTime() < Date.now();
}
