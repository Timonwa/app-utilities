/**
 * Narrows an unknown value to `Error` via `instanceof`; `false` rather than an exception for a
 * revoked proxy.
 *
 * @example isError(new TypeError("oops")) // true
 */
export function isError(value: unknown): value is Error {
  try {
    return value instanceof Error;
  } catch {
    return false;
  }
}
