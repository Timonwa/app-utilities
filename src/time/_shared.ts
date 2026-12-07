import {
  createWithLocaleFallback,
  groupThousands,
  isPossibleWallClock,
} from "../date/_shared.js";

// HH:MM or HH:MM:SS on a 24-hour clock, with a one-digit hour allowed; anchored and fixed-width.
const TIME_STRING_PATTERN = /^([01]?\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/;

export interface TimeStringComponents {
  hours: number;
  minutes: number;
  seconds: number;
}

/** The components of a valid HH:MM or HH:MM:SS string, or `null` for anything else. */
export function readTimeStringComponents(value: unknown): TimeStringComponents | null {
  if (typeof value !== "string") return null;
  const match = TIME_STRING_PATTERN.exec(value);
  if (!match) return null;
  return {
    hours: Number(match[1]),
    minutes: Number(match[2]),
    seconds: Number(match[3] ?? 0),
  };
}

/** Seconds since midnight for a valid HH:MM or HH:MM:SS string, or `null` for anything else. */
export function readTimeStringSeconds(
  timeString: string | null | undefined,
): number | null {
  const components = readTimeStringComponents(timeString);
  if (!components) return null;
  return components.hours * 3600 + components.minutes * 60 + components.seconds;
}

export interface WholeDuration {
  sign: "" | "-";
  whole: number;
}

/** A duration's magnitude in whole `unitMillis`, floored, and a `-` when it is negative and
 *  not zero once floored. `null` for non-numbers, NaN, ±Infinity and magnitudes past
 *  `Number.MAX_SAFE_INTEGER` units, where the digits stop being exact. */
export function readWholeDuration(
  value: number | null | undefined,
  unitMillis: number,
): WholeDuration | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const whole = Math.floor(Math.abs(value) / unitMillis);
  if (!Number.isSafeInteger(whole)) return null;
  return { sign: value < 0 && whole > 0 ? "-" : "", whole };
}

export const padTimeSegment = (value: number): string => String(value).padStart(2, "0");

export function isWholeNumberInRange(value: unknown, min: number, max: number): boolean {
  return (
    typeof value === "number" && Number.isInteger(value) && value >= min && value <= max
  );
}

// A datetime-local value, with the seconds and milliseconds a `step` under 60 adds; the
// date and time are checked for real ranges after.
const DATE_TIME_LOCAL_PATTERN =
  /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?$/;

/** Whether a string is exactly `YYYY-MM-DDTHH:mm`, optionally with `:ss` or `:ss.sss`,
 *  holding a real date and time. */
export function isDateTimeLocalValue(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = DATE_TIME_LOCAL_PATTERN.exec(value);
  return (
    match !== null &&
    isPossibleWallClock({
      year: Number(match[1]),
      month: Number(match[2]),
      day: Number(match[3]),
      hour: Number(match[4]),
      minute: Number(match[5]),
      second: Number(match[6] ?? 0),
    })
  );
}

export type DurationStyle = "long" | "short" | "narrow";

export interface DurationFields {
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
}

type DurationUnit = keyof DurationFields;

interface DurationFormatter {
  format(duration: DurationFields): string;
}

// TypeScript's libs don't declare Intl.DurationFormat yet.
type DurationFormatConstructor = new (
  locale: string | undefined,
  options: Record<string, string>,
) => DurationFormatter;

const ENGLISH_DURATION_UNITS: Record<
  DurationStyle,
  Record<DurationUnit, readonly [one: string, other: string]>
> = {
  long: {
    days: [" day", " days"],
    hours: [" hour", " hours"],
    minutes: [" minute", " minutes"],
    seconds: [" second", " seconds"],
  },
  short: {
    days: [" day", " days"],
    hours: [" hr", " hr"],
    minutes: [" min", " min"],
    seconds: [" sec", " sec"],
  },
  narrow: {
    days: ["d", "d"],
    hours: ["h", "h"],
    minutes: ["m", "m"],
    seconds: ["s", "s"],
  },
};

/** What en `Intl.DurationFormat` prints for non-negative fields, for engines without it. */
function formatDurationInEnglish(
  fields: DurationFields,
  sign: "" | "-",
  zeroUnit: DurationUnit,
  style: DurationStyle,
): string {
  const units = ENGLISH_DURATION_UNITS[style] ?? ENGLISH_DURATION_UNITS.long;
  const parts: string[] = [];
  for (const unit of ["days", "hours", "minutes", "seconds"] as const) {
    const amount = fields[unit] ?? 0;
    if (amount > 0)
      parts.push(`${groupThousands(amount)}${units[unit][amount === 1 ? 0 : 1]}`);
  }
  if (parts.length === 0) return `0${units[zeroUnit][1]}`;
  return `${sign}${parts.join(style === "narrow" ? " " : ", ")}`;
}

/** Non-negative duration fields through `Intl.DurationFormat`, signed by `sign`, with
 *  `zeroUnit` shown when every field is zero. English where the runtime lacks the API
 *  (React Native's Hermes) or it rejects the fields; an invalid locale uses the runtime's. */
export function formatDurationFields(
  fields: DurationFields,
  sign: "" | "-",
  zeroUnit: DurationUnit,
  locale: string,
  style: DurationStyle,
): string {
  const isZero = Object.values(fields).every((amount) => amount === 0);
  const DurationFormat: unknown = Reflect.get(Intl, "DurationFormat");
  if (typeof DurationFormat === "function") {
    const options: Record<string, string> = { style };
    if (isZero) options[`${zeroUnit}Display`] = "always";
    const formatter = createWithLocaleFallback(
      (attempt) => new (DurationFormat as DurationFormatConstructor)(attempt, options),
      locale,
    );
    const signed: DurationFields = {};
    for (const [unit, amount] of Object.entries(fields) as [DurationUnit, number][]) {
      // A zero stays 0, not -0, so every field carries the same sign.
      signed[unit] = sign === "-" && amount !== 0 ? -amount : amount;
    }
    try {
      if (formatter) return formatter.format(signed);
    } catch {}
  }
  return formatDurationInEnglish(fields, sign, zeroUnit, style);
}
