import {
  getUtcMillisFromParts,
  getZonedOffsetMillis,
  type ZonedDateParts,
} from "./_shared.js";
import { MILLIS_PER_DAY } from "./millis-constants.js";

export interface ParseDateTimeLocalOptions {
  timeZone: string;
  ambiguous?: "earlier" | "later" | "reject";
}

// The shapes an <input type="datetime-local"> produces; seconds and millis are optional.
const DATE_TIME_LOCAL_PATTERN =
  /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/;

function getDaysInMonth(year: number, month: number): number {
  const date = new Date(0);
  date.setUTCFullYear(year, month, 0);
  return date.getUTCDate();
}

function isPossibleWallClock(parts: ZonedDateParts): boolean {
  return (
    parts.year >= 1 &&
    parts.month >= 1 &&
    parts.month <= 12 &&
    parts.day >= 1 &&
    parts.day <= getDaysInMonth(parts.year, parts.month) &&
    parts.hour <= 23 &&
    parts.minute <= 59 &&
    parts.second <= 59
  );
}

/**
 * Reads a `datetime-local` value ("2026-03-08T14:30") as wall-clock time in an IANA
 * `timeZone` and returns that instant. `null` for a malformed or impossible value, an
 * unknown zone, or a time a DST jump skips. A time a DST fall-back repeats is ambiguous:
 * `null` by default, or pass `ambiguous: "earlier"` or `"later"` to pick one.
 *
 * @example parseDateTimeLocal("2026-03-08T14:30", { timeZone: "Africa/Lagos" })?.toISOString() // "2026-03-08T13:30:00.000Z"
 */
export function parseDateTimeLocal(
  value: string,
  options: ParseDateTimeLocalOptions,
): Date | null {
  const timeZone = options?.timeZone;
  const match = DATE_TIME_LOCAL_PATTERN.exec(String(value ?? ""));
  if (!match || !timeZone) return null;

  const parts: ZonedDateParts = {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: Number(match[4]),
    minute: Number(match[5]),
    second: Number(match[6] ?? 0),
  };
  if (!isPossibleWallClock(parts)) return null;
  const wallTime = getUtcMillisFromParts(parts, Number((match[7] ?? "0").padEnd(3, "0")));

  // The offsets a day either side cover any single transition near this wall time;
  // an offset is right only when the instant it gives really shows that offset.
  const offsets = new Set<number>();
  for (const probe of [wallTime - MILLIS_PER_DAY, wallTime, wallTime + MILLIS_PER_DAY]) {
    const offset = getZonedOffsetMillis(new Date(probe), timeZone);
    if (offset === null) return null;
    offsets.add(offset);
  }
  const instants = [...offsets]
    .map((offset) => wallTime - offset)
    .filter(
      (instant) =>
        getZonedOffsetMillis(new Date(instant), timeZone) === wallTime - instant,
    )
    .sort((a, b) => a - b);

  const earliest = instants[0];
  const latest = instants[instants.length - 1];
  if (earliest === undefined || latest === undefined) return null;
  if (earliest === latest) return new Date(earliest);
  const ambiguous = options.ambiguous ?? "reject";
  if (ambiguous === "reject") return null;
  return new Date(ambiguous === "later" ? latest : earliest);
}
