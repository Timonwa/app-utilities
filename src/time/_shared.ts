import { isValidTimeString } from "./is-valid-time-string.js";
import { parseTimeString } from "./parse-time-string.js";

/** Seconds since midnight for a valid HH:MM or HH:MM:SS string, or `null` for anything else —
 *  the strict reader the arithmetic helpers use, since `parseTimeString` reads garbage as 0. */
export function readTimeStringSeconds(
  timeString: string | null | undefined,
): number | null {
  if (typeof timeString !== "string" || !isValidTimeString(timeString)) return null;
  const { hours, minutes, seconds } = parseTimeString(timeString);
  return hours * 3600 + minutes * 60 + seconds;
}
