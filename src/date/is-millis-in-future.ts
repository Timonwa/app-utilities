import { readMillis } from "./_shared.js";

/**
 * Checks whether a millis timestamp is strictly in the future; `false` for `null`, `NaN`
 * or millis beyond a Date's range.
 *
 * @example isMillisInFuture(Date.UTC(2030, 0, 1)) // true
 */
export function isMillisInFuture(millis: number | null | undefined): boolean {
  const date = readMillis(millis);
  return date !== null && date.getTime() > Date.now();
}
