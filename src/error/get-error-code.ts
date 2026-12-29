import { readErrorProp, readNonEmptyString } from "./_shared.js";

/**
 * Reads the `code` an error carries: a string such as Firebase's `"auth/user-not-found"`,
 * Node's `"ENOENT"` or axios's `"ERR_NETWORK"`, or a whole number such as gRPC's 6.
 * `undefined` for a blank or missing code, and it never throws. Only the error's own code
 * counts; for a wrapped error, such as Node's "fetch failed", pass `error.cause`.
 *
 * @example getErrorCode({ code: "auth/user-not-found" }) // "auth/user-not-found"
 */
export function getErrorCode(error: unknown): string | number | undefined {
  try {
    const code = readErrorProp(error, "code");
    return typeof code === "number" && Number.isInteger(code)
      ? code
      : readNonEmptyString(code);
  } catch {
    return undefined;
  }
}
