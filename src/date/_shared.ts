import { addMonths, parseISO } from "date-fns";
import { MILLIS_PER_DAY } from "./millis-constants.js";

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

/** The signed amount and unit to show for an offset in seconds. Rounds first and carries
 *  to the next unit when rounding fills this one, so 59.6 s is 1 minute, not 60 seconds. */
export function getRelativeTimeAmount(seconds: number): {
  value: number;
  unit: Intl.RelativeTimeFormatUnit;
} {
  let duration = seconds;
  for (const division of RELATIVE_TIME_DIVISIONS) {
    const rounded = Math.round(Math.abs(duration));
    // Both checks: a week (4.34524) rounds to 4 while already past a month's length.
    if (Math.abs(duration) < division.amount && rounded < division.amount) {
      return { value: duration < 0 ? -rounded : rounded, unit: division.unit };
    }
    duration /= division.amount;
  }
  return { value: Math.round(duration), unit: "year" };
}

/** An Intl object for `locale`, or for the runtime's when that locale is invalid; `null`
 *  when the constructor is missing (React Native's Hermes) or rejects the options too. */
export function createWithLocaleFallback<T>(
  create: (locale: string | undefined) => T,
  locale: string | null | undefined,
): T | null {
  for (const attempt of [locale ?? undefined, undefined]) {
    try {
      return create(attempt);
    } catch {}
  }
  return null;
}

/** A whole number with English thousands separators ("1,234"), without Intl. */
export function groupThousands(value: number): string {
  const digits = String(Math.abs(value));
  let grouped = "";
  for (let index = 0; index < digits.length; index++) {
    if (index > 0 && (digits.length - index) % 3 === 0) grouped += ",";
    grouped += digits[index];
  }
  return value < 0 ? `-${grouped}` : grouped;
}

const ENGLISH_NAMED_RELATIVE: Partial<
  Record<Intl.RelativeTimeFormatUnit, readonly [past: string, future: string]>
> = {
  day: ["yesterday", "tomorrow"],
  week: ["last week", "next week"],
  month: ["last month", "next month"],
  year: ["last year", "next year"],
};

const ENGLISH_NARROW_UNIT: Partial<Record<Intl.RelativeTimeFormatUnit, string>> = {
  second: "s",
  minute: "m",
  hour: "h",
  day: "d",
  week: "w",
  month: "mo",
  year: "y",
};

/** What en `Intl.RelativeTimeFormat` prints for the units `getRelativeTimeAmount` returns —
 *  `numeric: "auto"` for `"long"`, `style: "narrow", numeric: "always"` for `"narrow"` — for
 *  engines that lack the API. */
export function formatRelativeTimeInEnglish(
  value: number,
  unit: Intl.RelativeTimeFormatUnit,
  style: "long" | "narrow",
): string {
  const amount = groupThousands(Math.abs(value));
  if (style === "narrow") {
    const narrow = `${amount}${ENGLISH_NARROW_UNIT[unit] ?? unit}`;
    return value < 0 ? `${narrow} ago` : `in ${narrow}`;
  }
  if (value === 0) return "now";
  const named = Math.abs(value) === 1 ? ENGLISH_NAMED_RELATIVE[unit] : undefined;
  if (named) return value < 0 ? named[0] : named[1];
  const words = `${amount} ${unit}${Math.abs(value) === 1 ? "" : "s"}`;
  return value < 0 ? `${words} ago` : `in ${words}`;
}

export const padNumber = (value: number, length = 2): string =>
  String(value).padStart(length, "0");

export function isTimeZoneGiven(timeZone: string | null | undefined): timeZone is string {
  return timeZone !== undefined && timeZone !== null;
}

/** The Date when it holds a real instant, else `null` — `null`, strings and Invalid Dates
 *  all fail. */
export function readValidDate(value: unknown): Date | null {
  return value instanceof Date && !Number.isNaN(value.getTime()) ? value : null;
}

/** A Date for finite millis inside the ±8.64e15 range a Date can hold, else `null`. */
export function readMillis(value: unknown): Date | null {
  return typeof value === "number" ? readValidDate(new Date(value)) : null;
}

/** A Date for Unix seconds a Date can hold, else `null`. Rounds to the millisecond, because
 *  a time such as 2151836262.925 multiplies to a hair off the whole millis it came from. */
export function readUnixSeconds(value: unknown): Date | null {
  return typeof value === "number" ? readMillis(Math.round(value * 1000)) : null;
}

/** Millis from now until a date, 0 once it has passed; `NaN` for `null`. */
export function getMillisLeft(date: Date | null): number {
  return date ? Math.max(0, date.getTime() - Date.now()) : Number.NaN;
}

/** Millis from a date until now, 0 while it is still ahead; `NaN` for `null`. */
export function getMillisElapsed(date: Date | null): number {
  return date ? Math.max(0, Date.now() - date.getTime()) : Number.NaN;
}

/** YYYY-MM-DD from LOCAL calendar components, `""` for an invalid date. Going through
 *  `toISOString()` converts to UTC first, which shifts the date near midnight — in Lagos
 *  at 00:30, "today" via UTC is yesterday. */
export function toLocalIsoDate(date: Date | null | undefined): string {
  const validDate = readValidDate(date);
  if (!validDate) return "";
  const year = validDate.getFullYear();
  // Outside 0–9999 ISO needs a sign and six digits, the form toISOString() uses.
  const isoYear =
    year >= 0 && year <= 9999
      ? padNumber(year, 4)
      : `${year < 0 ? "-" : "+"}${padNumber(Math.abs(year), 6)}`;
  return `${isoYear}-${padNumber(validDate.getMonth() + 1)}-${padNumber(validDate.getDate())}`;
}

/** The ISO string of a valid date, `""` otherwise — `toISOString()` throws on an Invalid Date. */
export function toIsoStringOrEmpty(date: Date | null): string {
  return readValidDate(date)?.toISOString() ?? "";
}

/** `Intl.DateTimeFormat` output in `locale`, or the runtime's when that one is invalid;
 *  `""` for an invalid date or options Intl rejects (an unknown time zone, clashing styles). */
export function formatDateWithIntl(
  date: Date | null,
  locale: string | null | undefined,
  options: Intl.DateTimeFormatOptions,
): string {
  const validDate = readValidDate(date);
  if (!validDate) return "";
  const formatter = createWithLocaleFallback(
    (attempt) => new Intl.DateTimeFormat(attempt, options),
    locale,
  );
  try {
    return formatter?.format(validDate) ?? "";
  } catch {
    return "";
  }
}

/** The caller's options over `defaults` — unless they set `dateStyle` or `timeStyle`,
 *  which Intl refuses to combine with individual fields like `year`. */
export function mergeDateTimeFormatOptions(
  defaults: Intl.DateTimeFormatOptions,
  options: Intl.DateTimeFormatOptions | null | undefined,
): Intl.DateTimeFormatOptions {
  if (options?.dateStyle !== undefined || options?.timeStyle !== undefined)
    return options;
  return { ...defaults, ...options };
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

export function getDaysInMonth(year: number, month: number): number {
  const date = new Date(0);
  date.setUTCFullYear(year, month, 0);
  return date.getUTCDate();
}

export function isPossibleWallClock(parts: ZonedDateParts): boolean {
  return (
    parts.month >= 1 &&
    parts.month <= 12 &&
    parts.day >= 1 &&
    parts.day <= getDaysInMonth(parts.year, parts.month) &&
    parts.hour <= 23 &&
    parts.minute <= 59 &&
    parts.second <= 59
  );
}

// Longer than any ISO 8601 string, so a huge input never reaches a regex or parseISO.
const MAX_ISO_STRING_LENGTH = 64;

// The common extended form: a date, optionally a time (T, or the space RFC 3339 allows)
// and a Z or ±HH:mm offset. Fixed-width groups and a bounded fraction keep it linear.
const EXTENDED_ISO_PATTERN =
  /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?(Z|[+-]\d{2}:\d{2})?)?$/;

// Every other ISO 8601 shape parseISO reads (basic, week, ordinal, year-month, reduced
// times, ±HH and ±HHmm). Checked first because parseISO reads a malformed offset like
// "+1111" or "Zjunk" as UTC and applies "+99" as 99 hours instead of rejecting them.
const OTHER_ISO_FORM_PATTERN =
  /^(?:\d{4}|[+-]\d{6})(?:-?(?:W\d{2}(?:-?\d)?|\d{3}|\d{2}(?:-?\d{2})?))?(?:[T ]\d{2}(?:[.,]\d{1,9}|:?\d{2}(?:[.,]\d{1,9}|:?\d{2}(?:[.,]\d{1,9})?)?)?(?:Z|[+-](?:[01]\d|2[0-3])(?::?[0-5]\d)?)?)?$/;

function readExtendedIsoString(value: string): Date | null {
  const match = EXTENDED_ISO_PATTERN.exec(value);
  if (!match) return null;

  const parts: ZonedDateParts = {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: Number(match[4] ?? 0),
    minute: Number(match[5] ?? 0),
    second: Number(match[6] ?? 0),
  };
  if (!isPossibleWallClock(parts)) return null;
  const milliseconds = Number((match[7] ?? "").slice(0, 3).padEnd(3, "0"));
  const offset = match[8];

  if (offset === undefined) {
    // setFullYear, not the Date constructor, which reads years 0–99 as 1900–1999.
    const date = new Date(2000, 0, 1);
    date.setFullYear(parts.year, parts.month - 1, parts.day);
    date.setHours(parts.hour, parts.minute, parts.second, milliseconds);
    return readValidDate(date);
  }
  const offsetHours = offset === "Z" ? 0 : Number(offset.slice(1, 3));
  const offsetMinutes = offset === "Z" ? 0 : Number(offset.slice(4, 6));
  if (offsetHours > 23 || offsetMinutes > 59) return null;
  const offsetMillis =
    (offset.startsWith("-") ? -1 : 1) * (offsetHours * 60 + offsetMinutes) * 60_000;
  return readMillis(getUtcMillisFromParts(parts, milliseconds) - offsetMillis);
}

/** Reads an ISO 8601 string, extended or basic, including week and ordinal dates. A date
 *  with no time, or a time with no offset, is LOCAL time; a Z or offset makes it that
 *  instant. `null` for non-strings, other date formats and impossible dates (2024-02-31). */
export function readIsoString(value: unknown): Date | null {
  if (typeof value !== "string" || value.length > MAX_ISO_STRING_LENGTH) return null;
  const extended = readExtendedIsoString(value);
  if (extended) return extended;
  // parseISO rejects impossible dates rather than rolling them over, and reads "T24:00".
  return OTHER_ISO_FORM_PATTERN.test(value) ? readValidDate(parseISO(value)) : null;
}

/** `readIsoString` limited to a date-time that names its offset (a Z or ±HH:mm), so it is
 *  one instant everywhere; `null` for a bare date or a time with no offset. */
export function readIsoInstantString(value: unknown): Date | null {
  if (typeof value !== "string") return null;
  const timeStart = value.search(/[T ]/);
  // Past the date, a Z, + or - can only start the offset.
  if (timeStart === -1 || !/[Z+-]/.test(value.slice(timeStart))) return null;
  return readIsoString(value);
}

/** `readIsoString`, except that a string with no offset is wall time in `timeZone` rather
 *  than the runtime's zone, so "2024-01-15" is that day there. `null` for an unknown zone. */
export function readIsoStringInTimeZone(
  value: unknown,
  timeZone: string | null | undefined,
): Date | null {
  const date = readIsoString(value);
  if (!isTimeZoneGiven(timeZone) || !date || typeof value !== "string") return date;
  const timeStart = value.search(/[T ]/);
  if (timeStart !== -1 && /[Z+-]/.test(value.slice(timeStart))) return date;
  // Read as UTC, an offset-free string's instant is its wall time as UTC millis.
  const wallDate = readIsoString(timeStart === -1 ? `${value}T00:00Z` : `${value}Z`);
  return wallDate
    ? readMillis(getInstantForWallTime(wallDate.getTime(), timeZone))
    : null;
}

/** The instants that show a wall time (its parts as UTC millis) in a zone, earliest first:
 *  one normally, two in a DST fall-back overlap, none in a spring-forward gap. `null` for
 *  an unknown zone. */
export function getInstantsForWallTime(
  wallTime: number,
  timeZone: string,
): number[] | null {
  // The offsets a day either side cover any single transition near this wall time;
  // an offset is right only when the instant it gives really shows that offset.
  const offsets = new Set<number>();
  for (const probe of [wallTime - MILLIS_PER_DAY, wallTime, wallTime + MILLIS_PER_DAY]) {
    const offset = getZonedOffsetMillis(new Date(probe), timeZone);
    if (offset === null) return null;
    offsets.add(offset);
  }
  return [...offsets]
    .map((offset) => wallTime - offset)
    .filter(
      (instant) =>
        getZonedOffsetMillis(new Date(instant), timeZone) === wallTime - instant,
    )
    .sort((a, b) => a - b);
}

/** Calendar months added on a zone's wall clock, clamping the day to the target month's
 *  last (Jan 31 + 1 → Feb 29). A skipped wall time moves forward by the gap; a repeated
 *  one takes the earlier instant. Invalid Date for an invalid date, amount or zone. */
export function addMonthsInTimeZone(date: Date, months: number, timeZone: string): Date {
  const parts = getZonedDateParts(date, timeZone);
  const wholeMonths = Math.trunc(months);
  if (!parts || !Number.isFinite(wholeMonths)) return new Date(Number.NaN);

  const monthIndex = parts.year * 12 + parts.month - 1 + wholeMonths;
  const year = Math.floor(monthIndex / 12);
  const month = monthIndex - year * 12 + 1;
  const day = Math.min(parts.day, getDaysInMonth(year, month));
  const milliseconds = ((date.getTime() % 1000) + 1000) % 1000;
  const wallTime = getUtcMillisFromParts({ ...parts, year, month, day }, milliseconds);
  return new Date(getInstantForWallTime(wallTime, timeZone));
}

/** The instant that shows a wall time (its parts as UTC millis) in a zone: the earlier of
 *  a repeated one, and a skipped one moved forward by the gap. `NaN` for an unknown zone. */
export function getInstantForWallTime(wallTime: number, timeZone: string): number {
  const instants = getInstantsForWallTime(wallTime, timeZone);
  if (!instants) return Number.NaN;
  const earliest = instants[0];
  if (earliest !== undefined) return earliest;
  // A skipped wall time keeps the offset from before the jump, so it lands the gap later.
  const offsetBefore = getZonedOffsetMillis(
    new Date(wallTime - MILLIS_PER_DAY),
    timeZone,
  );
  return offsetBefore === null ? Number.NaN : wallTime - offsetBefore;
}

/** Calendar days added on a zone's wall clock, keeping the time of day, with the same DST
 *  rule as `getInstantForWallTime`; a fraction then adds that share of 24 hours. Invalid
 *  Date for an invalid date, amount or zone. */
export function addDaysInTimeZone(
  date: Date | null,
  days: number,
  timeZone: string,
): Date {
  const parts = date ? getZonedDateParts(date, timeZone) : null;
  const wholeDays = Math.trunc(days);
  if (!date || !parts || !Number.isFinite(wholeDays)) return new Date(Number.NaN);
  const milliseconds = ((date.getTime() % 1000) + 1000) % 1000;
  const wallTime =
    getUtcMillisFromParts(parts, milliseconds) + wholeDays * MILLIS_PER_DAY;
  return new Date(
    getInstantForWallTime(wallTime, timeZone) + (days - wholeDays) * MILLIS_PER_DAY,
  );
}

/** Calendar days added on the runtime's local calendar, keeping the time of day across
 *  DST; a fraction then adds that share of 24 hours. Invalid Date for `null`. */
export function addDaysInLocalTime(date: Date | null | undefined, days: number): Date {
  const result = new Date(date ?? Number.NaN);
  const wholeDays = Math.trunc(days);
  result.setDate(result.getDate() + wholeDays);
  return new Date(result.getTime() + (days - wholeDays) * MILLIS_PER_DAY);
}

/** The first instant of the zone's calendar day `days` after the one holding `date` —
 *  after the gap when DST skips midnight. `NaN` for an invalid date or zone. */
export function getStartOfDayInTimeZone(
  date: Date | null,
  timeZone: string,
  days = 0,
): number {
  const parts = date ? getZonedDateParts(date, timeZone) : null;
  if (!parts) return Number.NaN;
  const midnight = getUtcMillisFromParts({ ...parts, hour: 0, minute: 0, second: 0 });
  return getInstantForWallTime(midnight + days * MILLIS_PER_DAY, timeZone);
}

/** The first instant of the zone's calendar month `months` after the one holding `date`.
 *  `NaN` for an invalid date or zone. */
export function getStartOfMonthInTimeZone(
  date: Date | null,
  timeZone: string,
  months = 0,
): number {
  const parts = date ? getZonedDateParts(date, timeZone) : null;
  if (!parts) return Number.NaN;
  const monthIndex = parts.year * 12 + parts.month - 1 + months;
  const year = Math.floor(monthIndex / 12);
  const month = monthIndex - year * 12 + 1;
  const wallTime = getUtcMillisFromParts({
    year,
    month,
    day: 1,
    hour: 0,
    minute: 0,
    second: 0,
  });
  return getInstantForWallTime(wallTime, timeZone);
}

/** Calendar months added on the runtime's local calendar, or on `timeZone`'s wall clock
 *  when one is given. */
export function addCalendarMonths(
  date: Date,
  months: number,
  timeZone: string | null | undefined,
): Date {
  return timeZone === undefined || timeZone === null
    ? addMonths(date, months)
    : addMonthsInTimeZone(date, months, timeZone);
}

/** Ascending -1, 0 or 1, with a missing time after every real one so a sort keeps them last. */
export function compareTimesInvalidLast(
  timeA: number | undefined,
  timeB: number | undefined,
): number {
  if (timeA === undefined) return timeB === undefined ? 0 : 1;
  if (timeB === undefined) return -1;
  return Math.sign(timeA - timeB);
}
