import { readIsoString } from "./_shared.js";

/**
 * Checks whether an ISO string is strictly before now; a bare YYYY-MM-DD means local
 * midnight. `false` for a string that isn't ISO or `null`.
 *
 * @example isISODateInPast("2020-01-15T00:00:00.000Z") // true
 */
export function isISODateInPast(isoString: string | null | undefined): boolean {
  const date = readIsoString(isoString);
  return date !== null && date.getTime() < Date.now();
}
