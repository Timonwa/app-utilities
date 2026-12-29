import { getErrorCode } from "./get-error-code.js";

/**
 * Checks whether an error carries a specific `code`, read as `getErrorCode` does; never
 * throws. The match is exact, so `6` and `"6"` are different codes.
 *
 * @example hasErrorCode({ code: "ENOENT" }, "ENOENT") // true
 */
export function hasErrorCode(error: unknown, code: string | number): boolean {
  const errorCode = getErrorCode(error);
  return errorCode !== undefined && errorCode === code;
}
