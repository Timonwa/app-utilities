/** Unit ladder for relative-time formatting — each row is how many of this unit fit in
 *  the next. Walked until the remaining amount fits, so the largest sensible unit wins. */
export const RELATIVE_TIME_DIVISIONS: ReadonlyArray<{
  amount: number;
  unit: Intl.RelativeTimeFormatUnit;
}> = [
  { amount: 60, unit: "second" },
  { amount: 60, unit: "minute" },
  { amount: 24, unit: "hour" },
  { amount: 7, unit: "day" },
  { amount: 4.34524, unit: "week" },
  { amount: 12, unit: "month" },
  { amount: Number.POSITIVE_INFINITY, unit: "year" },
];

/** YYYY-MM-DD from LOCAL calendar components. Going through `toISOString()` converts to
 *  UTC first, which shifts the date near midnight — in Lagos at 00:30, "today" via UTC
 *  is yesterday. */
export function toLocalIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export interface ZonedDateParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

// Intl switches to BCE eras below year 1, which the numeric parts below cannot express.
const EARLIEST_SUPPORTED_MILLIS = -62_135_596_800_000 + 86_400_000;
// Built once per zone: a formatter is slow to create, and one parse reads six offsets.
const zonedFormatters = new Map<string, Intl.DateTimeFormat>();

function getZonedFormatter(timeZone: string): Intl.DateTimeFormat | null {
  const cached = zonedFormatters.get(timeZone);
  if (cached) return cached;
  try {
    // h23 so midnight reads as 0 — some engines print "24" under hour12: false.
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      calendar: "gregory",
      numberingSystem: "latn",
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
    zonedFormatters.set(timeZone, formatter);
    return formatter;
  } catch {
    return null;
  }
}

/** Wall-clock parts of an instant in an IANA time zone; `null` for an invalid date or
 *  an unknown zone. */
export function getZonedDateParts(date: Date, timeZone: string): ZonedDateParts | null {
  if (!(date instanceof Date)) return null;
  const time = date.getTime();
  if (Number.isNaN(time) || time < EARLIEST_SUPPORTED_MILLIS) return null;
  const formatter = getZonedFormatter(String(timeZone ?? ""));
  if (!formatter) return null;

  const parts: Partial<Record<Intl.DateTimeFormatPartTypes, number>> = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== "literal") parts[part.type] = Number(part.value);
  }
  return {
    year: parts.year ?? 0,
    month: parts.month ?? 0,
    day: parts.day ?? 0,
    hour: parts.hour ?? 0,
    minute: parts.minute ?? 0,
    second: parts.second ?? 0,
  };
}

/** UTC millis for calendar parts. Not `Date.UTC`, which reads years 0–99 as 1900–1999. */
export function getUtcMillisFromParts(parts: ZonedDateParts, milliseconds = 0): number {
  const date = new Date(0);
  date.setUTCFullYear(parts.year, parts.month - 1, parts.day);
  date.setUTCHours(parts.hour, parts.minute, parts.second, milliseconds);
  return date.getTime();
}

/** The zone's UTC offset at an instant, in milliseconds; `null` when it cannot be read. */
export function getZonedOffsetMillis(date: Date, timeZone: string): number | null {
  const parts = getZonedDateParts(date, timeZone);
  if (!parts) return null;
  // Intl has whole-second resolution, so compare against the instant floored to seconds.
  const flooredTime = Math.floor(date.getTime() / 1000) * 1000;
  return getUtcMillisFromParts(parts) - flooredTime;
}

export const padNumber = (value: number, length = 2): string =>
  String(value).padStart(length, "0");
