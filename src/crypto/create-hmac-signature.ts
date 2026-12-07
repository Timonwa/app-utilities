import {
  encodeSignature,
  type HmacAlgorithm,
  type HmacSecret,
  isUsableSecret,
  type SignatureEncoding,
  signWithHmac,
} from "./_shared.js";

export interface CreateHmacSignatureOptions {
  secret: HmacSecret;
  algorithm?: HmacAlgorithm;
  encoding?: SignatureEncoding;
}

/**
 * An HMAC signature of a message for signed links and tokens — SHA-256 as hex unless
 * `algorithm` and `encoding` say otherwise. A string secret is read as UTF-8; pass bytes
 * for a decoded key. Web Crypto, so it runs on any runtime and is async. Throws a
 * TypeError for an empty secret. Outgoing webhooks follow Standard Webhooks instead.
 *
 * @example await createHmacSignature("user-42", { secret: process.env.LINK_SECRET }) // "9f2c…" (64 hex characters)
 */
export async function createHmacSignature(
  message: string | Uint8Array,
  options: CreateHmacSignatureOptions,
): Promise<string> {
  const secret = options?.secret;
  if (!isUsableSecret(secret)) {
    throw new TypeError("createHmacSignature needs a non-empty secret");
  }
  const { algorithm = "SHA-256", encoding = "hex" } = options;
  return encodeSignature(await signWithHmac(message ?? "", secret, algorithm), encoding);
}
