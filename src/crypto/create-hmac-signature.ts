import { encodeBytes, isUsableSecret, signWithHmac } from "./_shared.js";
import type { HmacAlgorithm } from "./hmac-algorithm.js";
import type { HmacSecret } from "./hmac-secret.js";
import type { SignatureEncoding } from "./signature-encoding.js";

export interface CreateHmacSignatureOptions {
  /** A string is read as UTF-8; pass bytes for a decoded key. Empty or missing throws. */
  secret: HmacSecret | null | undefined;
  /** Defaults to "SHA-256". */
  algorithm?: HmacAlgorithm;
  /** Defaults to "hex", in lowercase. */
  encoding?: SignatureEncoding;
}

/**
 * An HMAC signature of a message for signed links and tokens — SHA-256 as hex unless
 * `algorithm` and `encoding` say otherwise. A string secret is read as UTF-8; pass bytes
 * for a decoded key. Web Crypto, so it runs on any runtime and is async. Throws a
 * TypeError for an empty or missing secret. Outgoing webhooks follow Standard Webhooks instead.
 *
 * @example await createHmacSignature("user-42", { secret: "s3cret" }) // "1136c48073bd2ba64f2a18895ff27ecfa11e24ccd2d86972ace148983668a992"
 */
export async function createHmacSignature(
  message: string | Uint8Array | null | undefined,
  options: CreateHmacSignatureOptions,
): Promise<string> {
  const secret = options?.secret;
  if (!isUsableSecret(secret)) {
    throw new TypeError("createHmacSignature needs a non-empty secret");
  }
  const { algorithm = "SHA-256", encoding = "hex" } = options;
  return encodeBytes(await signWithHmac(message ?? "", secret, algorithm), encoding);
}
