import { createWithLocaleFallback } from "../date/_shared.js";
import { isWholeNumberInRange } from "./_shared.js";

export interface FormatTimeComponentsTo12HourOptions {
  /** 24-hour clock, a whole number from 0 to 23; anything else gives "". */
  hours: number;
  /** A whole number from 0 to 59; anything else gives "". */
  minutes: number;
  /** Defaults to "en-US"; an invalid one falls back to the runtime's. */
  locale?: string;
}

/**
 * Converts 24-hour components to a localized 12-hour string: midnight is "12:00 AM", noon
 * "12:00 PM" with the default `locale`, `"en-US"`; an invalid locale falls back to the
 * runtime's. `""` unless `hours` is a whole number from 0 to 23 and `minutes` one from 0
 * to 59.
 *
 * @example formatTimeComponentsTo12Hour({ hours: 14, minutes: 30 }) // "2:30 PM"
 */
export function formatTimeComponentsTo12Hour(
  time: FormatTimeComponentsTo12HourOptions,
): string {
  const hours = time?.hours;
  const minutes = time?.minutes;
  if (!isWholeNumberInRange(hours, 0, 23) || !isWholeNumberInRange(minutes, 0, 59))
    return "";
  const formatter = createWithLocaleFallback(
    (locale) =>
      new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        minute: "2-digit",
        hourCycle: "h12",
        timeZone: "UTC",
      }),
    time.locale ?? "en-US",
  );
  if (!formatter) {
    const period = hours >= 12 ? "PM" : "AM";
    return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
  }
  const date = new Date(0);
  date.setUTCHours(hours, minutes);
  // Newer ICU puts a narrow no-break space before AM/PM; a plain space keeps output stable.
  return formatter.format(date).replaceAll("\u202f", " ");
}
