import { readIsoString, toIsoStringOrEmpty } from "./_shared.js";

/**
 * Adds hours to an ISO string and returns a full ISO string; a bare YYYY-MM-DD starts from
 * local midnight. `""` for a string that isn't ISO, `null`, or a result beyond a Date's
 * range.
 *
 * @example addHoursToISODate("2024-01-15T10:00:00.000Z", 3) // "2024-01-15T13:00:00.000Z"
 */
export function addHoursToISODate(
  isoString: string | null | undefined,
  hours: number,
): string {
  const date = readIsoString(isoString);
  if (!date) return "";
  date.setHours(date.getHours() + hours);
  return toIsoStringOrEmpty(date);
}
