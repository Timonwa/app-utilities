import { readIsoString, toIsoStringOrEmpty } from "./_shared.js";

/**
 * Adds minutes to an ISO string and returns a full ISO string; a bare YYYY-MM-DD starts
 * from local midnight. `""` for a string that isn't ISO, `null`, or a result beyond a
 * Date's range.
 *
 * @example addMinutesToISODate("2024-01-15T10:00:00.000Z", 30) // "2024-01-15T10:30:00.000Z"
 */
export function addMinutesToISODate(
  isoString: string | null | undefined,
  minutes: number,
): string {
  const date = readIsoString(isoString);
  if (!date) return "";
  date.setMinutes(date.getMinutes() + minutes);
  return toIsoStringOrEmpty(date);
}
