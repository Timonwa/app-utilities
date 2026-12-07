import { toWholeLength } from "./_shared.js";

const ALPHANUMERIC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/**
 * A random alphanumeric string, `length` (8) characters long. `Math.random`-based, so fine for
 * keys, filenames and display ids but not secrets or codes a user redeems; use
 * `generateReadableCode` (crypto-random) for those. A fractional length floors, and a negative
 * or non-finite one gives `""`.
 *
 * @example generateRandomString(8) // "aB3dE9fG"
 */
export function generateRandomString(length = 8): string {
  return Array.from({ length: toWholeLength(length) }, () =>
    ALPHANUMERIC.charAt(Math.floor(Math.random() * ALPHANUMERIC.length)),
  ).join("");
}
