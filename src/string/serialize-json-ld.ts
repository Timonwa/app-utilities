const SCRIPT_UNSAFE_CHARACTERS = /[<>&\u2028\u2029]/g;
const UNICODE_ESCAPES: Readonly<Record<string, string>> = {
  "<": "\\u003c",
  ">": "\\u003e",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

/**
 * JSON for an inline `<script type="application/ld+json">`: `JSON.stringify` with `<`,
 * `>`, `&` and the U+2028/U+2029 separators written as `\u` escapes, so a `</script>`
 * inside a title or description cannot close the tag. The output still parses to the
 * same data. Throws like `JSON.stringify` on circular data and BigInt; `undefined`
 * serializes as `"null"`.
 *
 * @example serializeJsonLd({ name: "</script>" }) // '{"name":"\\u003c/script\\u003e"}'
 */
export function serializeJsonLd(data: unknown): string {
  return (JSON.stringify(data) ?? "null").replace(
    SCRIPT_UNSAFE_CHARACTERS,
    (character) => UNICODE_ESCAPES[character] ?? character,
  );
}
