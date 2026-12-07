import { readIsoString } from "./_shared.js";

/**
 * Checks whether an ISO string is strictly after now; a bare YYYY-MM-DD means local
 * midnight. `false` for a string that isn't ISO or `null`.
 *
 * @example isISODateInFuture("2030-01-15T00:00:00.000Z") // true
 */
export function isISODateInFuture(isoString: string | null | undefined): boolean {
  const date = readIsoString(isoString);
  return date !== null && date.getTime() > Date.now();
}
