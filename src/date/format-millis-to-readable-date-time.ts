import { readMillis } from "./_shared.js";
import { formatDateToReadableDateTime } from "./format-date-to-readable-date-time.js";

export interface FormatMillisToReadableDateTimeOptions {
  locale?: string;
  timeZone?: string;
}

/**
 * A millis timestamp as a localized date and time — "January 15, 2024 at 3:30 PM" in
 * en-US. `locale` defaults to the runtime's. Shown in the runtime's local time zone, or
 * in `timeZone` when given. `""` for `null`, `NaN`, millis beyond a Date's range, an
 * invalid locale or an unknown zone.
 *
 * @example formatMillisToReadableDateTime(1705332600000, { locale: "en-US", timeZone: "UTC" }) // "January 15, 2024 at 3:30 PM"
 */
export function formatMillisToReadableDateTime(
  millis: number | null | undefined,
  options?: FormatMillisToReadableDateTimeOptions,
): string {
  return formatDateToReadableDateTime(readMillis(millis), options);
}
