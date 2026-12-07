/**
 * Constant-time string comparison for secrets — tokens, signatures, codes. It XOR-folds
 * every byte, length included, so the time taken never depends on where two values differ,
 * and needs no crypto API, so it runs anywhere. Fails closed on empty or missing values.
 *
 * @example isTimingSafeEqual(providedToken, expectedToken) // true only on exact match
 */
export function isTimingSafeEqual(
  a: string | null | undefined,
  b: string | null | undefined,
): boolean {
  // An unset expected secret must never match an absent token.
  if (typeof a !== "string" || typeof b !== "string" || a === "" || b === "") {
    return false;
  }
  const bytesA = new TextEncoder().encode(a);
  const bytesB = new TextEncoder().encode(b);
  const length = Math.max(bytesA.length, bytesB.length);
  let mismatch = bytesA.length ^ bytesB.length;
  for (let i = 0; i < length; i += 1) {
    mismatch |= (bytesA[i] ?? 0) ^ (bytesB[i] ?? 0);
  }
  return mismatch === 0;
}
