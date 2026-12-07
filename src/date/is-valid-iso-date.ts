/**
 * Checks for a real calendar date written as YYYY-MM-DD, rejecting impossible ones like
 * 2024-02-31, date-times and `null`.
 *
 * @example isValidIsoDate("2024-02-29") // true
 */
export function isValidIsoDate(str: string | null | undefined): boolean {
  if (typeof str !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const date = new Date(str);
  // V8 rolls overflowing days into the next month ("2024-02-31" → Mar 2), so round-trip
  // the parse (date-only strings parse as UTC) to catch them.
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === str;
}
