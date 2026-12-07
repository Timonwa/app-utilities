import { readIsoString, toIsoStringOrEmpty } from "./_shared.js";
import { MILLIS_PER_MINUTE } from "./millis-constants.js";

/**
 * Adds exact minutes to an ISO string and returns a full ISO string, so the result is
 * right across a DST change; a bare YYYY-MM-DD starts from local midnight. `""` for a
 * string that isn't ISO, `null`, or a result beyond a Date's range.
 *
 * @example addMinutesToIsoDate("2024-01-15T10:00:00.000Z", 30) // "2024-01-15T10:30:00.000Z"
 */
export function addMinutesToIsoDate(
  isoString: string | null | undefined,
  minutes: number,
): string {
  const date = readIsoString(isoString);
  if (!date) return "";
  return toIsoStringOrEmpty(new Date(date.getTime() + minutes * MILLIS_PER_MINUTE));
}
