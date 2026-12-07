import { formatDateWithIntl, readMillis } from "./_shared.js";

/**
 * Formats a millis timestamp as a localized date and time in the runtime's zone —
 * "January 15, 2024 at 3:30 PM" in en-US. `""` for `null`, `NaN`, millis beyond a Date's
 * range or an invalid locale.
 *
 * @example formatMillisToReadableDateTime(new Date(2024, 0, 15, 15, 30).getTime()) // "January 15, 2024 at 3:30 PM"
 */
export function formatMillisToReadableDateTime(
  millis: number | null | undefined,
  locale: string = "en-US",
): string {
  return formatDateWithIntl(readMillis(millis), locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
