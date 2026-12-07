import { getZonedDateParts, isTimeZoneGiven, readValidDate } from "../date/_shared.js";
import { padTimeSegment } from "./_shared.js";

export interface FormatDateToTimeOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's; unknown gives "". */
  timeZone?: string;
}

/**
 * The HH:MM:SS time of a Date on a 24-hour clock, in the runtime's local time zone or in
 * `timeZone` when given. `""` for an Invalid Date, `null` or an unknown zone.
 *
 * @example formatDateToTime(new Date("2024-01-15T15:30:45Z"), { timeZone: "UTC" }) // "15:30:45"
 */
export function formatDateToTime(
  date: Date | null | undefined,
  options?: FormatDateToTimeOptions,
): string {
  const validDate = readValidDate(date);
  if (!validDate) return "";
  const timeZone = options?.timeZone;
  if (!isTimeZoneGiven(timeZone)) {
    return [validDate.getHours(), validDate.getMinutes(), validDate.getSeconds()]
      .map(padTimeSegment)
      .join(":");
  }
  const parts = getZonedDateParts(validDate, timeZone);
  return parts
    ? [parts.hour, parts.minute, parts.second].map(padTimeSegment).join(":")
    : "";
}
