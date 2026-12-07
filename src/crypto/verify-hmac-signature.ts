import {
  encodeSignature,
  type HmacAlgorithm,
  type HmacSecret,
  isUsableSecret,
  type SignatureEncoding,
  signWithHmac,
} from "./_shared.js";
import { isTimingSafeEqual } from "./is-timing-safe-equal.js";

export interface VerifyHmacSignatureOptions {
  signature: string;
  secret: HmacSecret;
  algorithm?: HmacAlgorithm;
  encoding?: SignatureEncoding;
}

/**
 * Whether `signature` is the HMAC of a message, compared in constant time — SHA-256 and
 * case-insensitive hex unless told otherwise. Strip any scheme prefix ("sha256=") first,
 * and for webhooks pass the raw body exactly as received. Never throws: an empty secret
 * or signature, or any crypto failure, is `false`.
 *
 * @example await verifyHmacSignature(rawBody, { signature: header, secret, algorithm: "SHA-512" }) // true
 */
export async function verifyHmacSignature(
  message: string | Uint8Array,
  options: VerifyHmacSignatureOptions,
): Promise<boolean> {
  if (!options) return false;
  const { signature, secret, algorithm = "SHA-256", encoding = "hex" } = options;
  if (!isUsableSecret(secret) || typeof signature !== "string" || signature === "") {
    return false;
  }
  try {
    const expected = encodeSignature(
      await signWithHmac(message ?? "", secret, algorithm),
      encoding,
    );
    const received = encoding === "hex" ? signature.toLowerCase() : signature;
    return isTimingSafeEqual(expected, received);
  } catch {
    return false;
  }
}
