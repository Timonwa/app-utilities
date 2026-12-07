import { encodeBytes } from "./_shared.js";

/**
 * SHA-256 of a UTF-8 string as lowercase hex. Web Crypto, so it runs anywhere (Node, browser,
 * edge) and is async because `subtle.digest` is. `null` and `undefined` hash as `""`, never as
 * the text "null".
 *
 * @example await hashTextToSha256Hex("hello") // "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
 */
export async function hashTextToSha256Hex(
  text: string | null | undefined,
): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text ?? ""),
  );
  return encodeBytes(new Uint8Array(digest), "hex");
}
