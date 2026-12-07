import { buildCryptoRandomString, toWholeLength } from "./_shared.js";

/**
 * A random numeric code — an OTP, a verification code. Crypto-random, because a numeric
 * code is almost always something a user redeems, and `Math.random` is guessable. A
 * fractional length floors, and a negative or non-finite one gives `""`.
 *
 * @example generateNumericCode(6) // "482913"
 */
export function generateNumericCode(length: number): string {
  return buildCryptoRandomString(toWholeLength(length), "0123456789");
}
