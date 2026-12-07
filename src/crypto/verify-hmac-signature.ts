import { encodeBytes, isUsableSecret, signWithHmac } from "./_shared.js";
import type { HmacAlgorithm } from "./hmac-algorithm.js";
import type { HmacSecret } from "./hmac-secret.js";
import { isTimingSafeEqual } from "./is-timing-safe-equal.js";
import type { SignatureEncoding } from "./signature-encoding.js";

export interface VerifyHmacSignatureOptions {
  signature: string | null | undefined;
  secret: HmacSecret | null | undefined;
  algorithm?: HmacAlgorithm;
  encoding?: SignatureEncoding;
}

/**
 * Whether `signature` is the HMAC of a message, compared in constant time — SHA-256 and
 * case-insensitive hex unless told otherwise. Strip any scheme prefix ("sha256=") first,
 * and for webhooks pass the raw body exactly as received. Never throws: an empty secret
 * or signature, or any crypto failure, is `false`.
 *
 * @example await verifyHmacSignature("user-42", { signature: "1136c48073bd2ba64f2a18895ff27ecfa11e24ccd2d86972ace148983668a992", secret: "s3cret" }) // true
 */
export async function verifyHmacSignature(
  message: string | Uint8Array | null | undefined,
  options: VerifyHmacSignatureOptions,
): Promise<boolean> {
  if (!options) return false;
  const { signature, secret, algorithm = "SHA-256", encoding = "hex" } = options;
  if (!isUsableSecret(secret) || typeof signature !== "string" || signature === "") {
    return false;
  }
  try {
    const expected = encodeBytes(
      await signWithHmac(message ?? "", secret, algorithm),
      encoding,
    );
    const received = encoding === "hex" ? signature.toLowerCase() : signature;
    return isTimingSafeEqual(expected, received);
  } catch {
    return false;
  }
}
