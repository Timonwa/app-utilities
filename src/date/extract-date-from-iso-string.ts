import { readIsoString } from "./_shared.js";

/**
 * The date part of an ISO string as written, before the `T` or space — no time zone
 * conversion. `undefined` for `null` or a string that isn't ISO.
 *
 * @example extractDateFromIsoString("2024-01-15T10:30:00.000Z") // "2024-01-15"
 */
export function extractDateFromIsoString(
  isoString: string | null | undefined,
): string | undefined {
  if (typeof isoString !== "string" || !readIsoString(isoString)) return undefined;
  const timeStart = isoString.search(/[T ]/);
  return timeStart === -1 ? isoString : isoString.slice(0, timeStart);
}
