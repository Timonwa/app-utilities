const BASE64URL_TEXT = /^[A-Za-z0-9_-]*={0,2}$/;

/**
 * Decodes a base64url string — base64 with `-`/`_` instead of `+`/`/`, and padding
 * dropped. That is the encoding used by JWT segments and by URL-safe tokens.
 *
 * Returns `null` for anything undecodable — a character outside the alphabet, a bad length
 * or bytes that are not valid UTF-8 — so failure is never mistaken for a payload. `null`,
 * `undefined` and `""` decode to `""`.
 *
 * @example decodeBase64Url("eyJhIjoxfQ") // '{"a":1}'
 */
export function decodeBase64Url(value: string | null | undefined): string | null {
  const text = String(value ?? "");
  // atob ignores whitespace and accepts `+` and `/`, so the alphabet is checked first.
  if (!BASE64URL_TEXT.test(text)) return null;
  try {
    const base64 = text.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const bytes = Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}
