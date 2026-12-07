import { readValidDate } from "./_shared.js";

/**
 * Checks whether a date is strictly in the future; `false` for an Invalid Date or `null`.
 *
 * @example isDateInFuture(new Date("2030-01-01T00:00:00Z")) // true
 */
export function isDateInFuture(date: Date | null | undefined): boolean {
  const validDate = readValidDate(date);
  return validDate !== null && validDate.getTime() > Date.now();
}
