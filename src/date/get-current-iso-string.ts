/**
 * Now, as a full ISO 8601 string in UTC.
 *
 * @example getCurrentIsoString() // "2026-12-07T10:30:00.000Z"
 */
export function getCurrentIsoString(): string {
  return new Date().toISOString();
}
