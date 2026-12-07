import { readValidDate } from "./_shared.js";

/**
 * Converts a Date to milliseconds since the Unix epoch. `NaN` for an Invalid Date or
 * `null`, never the epoch.
 *
 * @example convertDateToMillis(new Date(Date.UTC(2024, 0, 15))) // 1705276800000
 */
export function convertDateToMillis(date: Date | null | undefined): number {
  return readValidDate(date)?.getTime() ?? Number.NaN;
}
