/**
 * Converts milliseconds since the Unix epoch to a Date. Invalid Date for `null`, `NaN`
 * or millis beyond a Date's range, never the epoch.
 *
 * @example convertMillisToDate(1705276800000).toISOString() // "2024-01-15T00:00:00.000Z"
 */
export function convertMillisToDate(millis: number | null | undefined): Date {
  return new Date(millis ?? Number.NaN);
}
