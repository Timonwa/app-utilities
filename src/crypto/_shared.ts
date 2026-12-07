import type { HmacAlgorithm } from "./hmac-algorithm.js";
import type { HmacSecret } from "./hmac-secret.js";
import type { SignatureEncoding } from "./signature-encoding.js";

// Copied into a fresh ArrayBuffer-backed array, which is what Web Crypto's types accept.
export const convertToBytes = (value: string | Uint8Array): Uint8Array<ArrayBuffer> =>
  typeof value === "string" ? new TextEncoder().encode(value) : new Uint8Array(value);

export const isUsableSecret = (
  secret: HmacSecret | null | undefined,
): secret is HmacSecret => secret !== null && secret !== undefined && secret.length > 0;

export async function signWithHmac(
  data: string | Uint8Array,
  secret: HmacSecret,
  algorithm: HmacAlgorithm,
): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    convertToBytes(secret),
    { name: "HMAC", hash: algorithm },
    false,
    ["sign"],
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, convertToBytes(data)));
}

/** Bytes as lowercase hex, base64, or unpadded base64url. */
export function encodeBytes(bytes: Uint8Array, encoding: SignatureEncoding): string {
  if (encoding === "hex") {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  const base64 = btoa(String.fromCharCode(...bytes));
  return encoding === "base64"
    ? base64
    : base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
