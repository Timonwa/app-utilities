/**
 * Now, as a new Date — completes the trio with `getCurrentIsoString` and
 * `getCurrentMillis`, so code written against this package stays in one vocabulary.
 *
 * @example getCurrentDate().toISOString() // "2026-12-07T10:30:00.000Z"
 */
export function getCurrentDate(): Date {
  return new Date();
}
