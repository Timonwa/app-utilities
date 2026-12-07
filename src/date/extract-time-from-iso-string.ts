import { readIsoString } from "./_shared.js";

/**
 * The time part of an ISO string as written, after the `T` or space and with any offset
 * — no time zone conversion. `undefined` for a date-only string, `null` or a string that
 * isn't ISO.
 *
 * @example extractTimeFromIsoString("2024-01-15T10:30:00.000Z") // "10:30:00.000Z"
 */
export function extractTimeFromIsoString(
  isoString: string | null | undefined,
): string | undefined {
  if (typeof isoString !== "string" || !readIsoString(isoString)) return undefined;
  const timeStart = isoString.search(/[T ]/);
  return timeStart === -1 ? undefined : isoString.slice(timeStart + 1);
}
