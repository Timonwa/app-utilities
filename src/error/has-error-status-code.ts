import { getErrorStatusCode } from "./get-error-status-code.js";

/**
 * Checks whether an error carries a specific HTTP status, read as `getErrorStatusCode` does;
 * never throws.
 *
 * @example hasErrorStatusCode({ response: { status: 429 } }, 429) // true
 */
export function hasErrorStatusCode(error: unknown, statusCode: number): boolean {
  const status = getErrorStatusCode(error);
  return status !== undefined && status === statusCode;
}
