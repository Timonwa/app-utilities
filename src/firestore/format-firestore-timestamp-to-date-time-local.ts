import { formatDateToDateTimeLocal } from "../date/index.js";
import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

export interface FormatFirestoreTimestampToDateTimeLocalOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's; unknown gives "". */
  timeZone?: string;
}

/**
 * Converts any Firestore timestamp representation (or Date, or unix millis) to the
 * `YYYY-MM-DDTHH:mm` value an `<input type="datetime-local">` expects, on `timeZone`'s wall
 * clock. Without `timeZone` it uses the runtime's zone, so a server and a browser can disagree;
 * pass the zone when rendering on the server. `""` for anything unparseable or an unknown zone.
 *
 * @example formatFirestoreTimestampToDateTimeLocal({ _seconds: 1789459200 }, { timeZone: "Africa/Lagos" }) // "2026-09-15T09:00"
 */
export function formatFirestoreTimestampToDateTimeLocal(
  value: unknown,
  options?: FormatFirestoreTimestampToDateTimeLocalOptions,
): string {
  const date = parseFirestoreTimestampToDate(value);
  if (!date) return "";
  if (options?.timeZone !== undefined) {
    return formatDateToDateTimeLocal(date, { timeZone: options.timeZone });
  }
  // Shifting by the offset can push a moment at the edge of the Date range out of it.
  const shifted = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return Number.isNaN(shifted.getTime()) ? "" : shifted.toISOString().slice(0, 16);
}
