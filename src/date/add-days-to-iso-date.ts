import { readIsoString, toIsoStringOrEmpty } from "./_shared.js";

/**
 * Adds calendar days to an ISO string on the runtime's local calendar and returns a full
 * ISO string; a bare YYYY-MM-DD starts from local midnight. `""` for a string that isn't
 * ISO, `null`, or a result beyond a Date's range.
 *
 * @example addDaysToISODate("2024-01-15T12:00:00.000Z", 5) // "2024-01-20T12:00:00.000Z"
 */
export function addDaysToISODate(
  isoString: string | null | undefined,
  days: number,
): string {
  const date = readIsoString(isoString);
  if (!date) return "";
  date.setDate(date.getDate() + days);
  return toIsoStringOrEmpty(date);
}
