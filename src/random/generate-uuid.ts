/**
 * A UUID v4 via the runtime's global `crypto.randomUUID` — no library. That needs Node 19+
 * or a browser in a secure context (HTTPS or localhost); React Native's Hermes needs a
 * polyfill. Throws an `Error` naming those requirements when `crypto.randomUUID` is missing.
 *
 * @example generateUuid() // "550e8400-e29b-41d4-a716-446655440000"
 */
export function generateUuid(): string {
  const webCrypto: Partial<Crypto> | undefined = globalThis.crypto;
  if (typeof webCrypto?.randomUUID !== "function") {
    throw new Error(
      "generateUuid needs crypto.randomUUID: use Node 19+, a browser page served over HTTPS or localhost, or install a polyfill (React Native's Hermes has none built in).",
    );
  }
  return webCrypto.randomUUID();
}
