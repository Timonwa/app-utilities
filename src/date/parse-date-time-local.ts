import {
  getInstantsForWallTime,
  getUtcMillisFromParts,
  isPossibleWallClock,
  type ZonedDateParts,
} from "./_shared.js";

export interface ParseDateTimeLocalOptions {
  /** An IANA zone such as "Africa/Lagos"; the value is wall-clock time there. */
  timeZone: string;
  /** Picks the instant for a time DST repeats; the default "reject" returns `null`. */
  ambiguous?: "earlier" | "later" | "reject";
}

// The shapes an <input type="datetime-local"> produces; seconds and millis are optional.
const DATE_TIME_LOCAL_PATTERN =
  /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/;

/**
 * Reads a `datetime-local` value ("2026-03-08T14:30") as wall-clock time in an IANA
 * `timeZone` and returns that instant. `null` for a malformed or impossible value, an
 * unknown zone, or a time a DST jump skips. A time a DST fall-back repeats is ambiguous:
 * `null` by default, or pass `ambiguous: "earlier"` or `"later"` to pick one.
 *
 * @example parseDateTimeLocal("2026-03-08T14:30", { timeZone: "Africa/Lagos" })?.toISOString() // "2026-03-08T13:30:00.000Z"
 */
export function parseDateTimeLocal(
  value: string | null | undefined,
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
  // Year 0 passes this check but not the zone lookup, which starts at year 1.
  if (!isPossibleWallClock(parts)) return null;
  const wallTime = getUtcMillisFromParts(parts, Number((match[7] ?? "0").padEnd(3, "0")));

  const instants = getInstantsForWallTime(wallTime, timeZone);
  if (!instants) return null;

  const earliest = instants[0];
  const latest = instants[instants.length - 1];
  if (earliest === undefined || latest === undefined) return null;
  if (earliest === latest) return new Date(earliest);
  const ambiguous = options?.ambiguous ?? "reject";
  if (ambiguous === "reject") return null;
  return new Date(ambiguous === "later" ? latest : earliest);
}
