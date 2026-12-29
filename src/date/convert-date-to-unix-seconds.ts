import { readValidDate } from "./_shared.js";

/**
 * Converts a Date to seconds since the Unix epoch. Exact, so milliseconds stay as a
 * fraction; wrap it in `Math.floor` for an API that takes whole seconds. `NaN` for an
 * Invalid Date or `null`, never the epoch.
 *
 * @example convertDateToUnixSeconds(new Date(Date.UTC(2024, 0, 15))) // 1705276800
 */
export function convertDateToUnixSeconds(date: Date | null | undefined): number {
  const validDate = readValidDate(date);
  return validDate ? validDate.getTime() / 1000 : Number.NaN;
}
