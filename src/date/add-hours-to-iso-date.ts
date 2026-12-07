import { readIsoString, toIsoStringOrEmpty } from "./_shared.js";
import { MILLIS_PER_HOUR } from "./millis-constants.js";

/**
 * Adds exact hours to an ISO string and returns a full ISO string, so +2 hours across a
 * DST change is two hours later; a bare YYYY-MM-DD starts from local midnight. `""` for a
 * string that isn't ISO, `null`, or a result beyond a Date's range.
 *
 * @example addHoursToIsoDate("2024-01-15T10:00:00.000Z", 3) // "2024-01-15T13:00:00.000Z"
 */
export function addHoursToIsoDate(
  isoString: string | null | undefined,
  hours: number,
): string {
  const date = readIsoString(isoString);
  if (!date) return "";
  return toIsoStringOrEmpty(new Date(date.getTime() + hours * MILLIS_PER_HOUR));
}
