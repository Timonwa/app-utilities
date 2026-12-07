/**
 * Whether a string is an absolute `http:` or `https:` URL, judged by the WHATWG URL
 * parser — not `startsWith("http")`, which also passes "httpfoo". Check user-supplied
 * links with it before rendering them: `javascript:` and `data:` URLs fail.
 *
 * @example isHttpUrl("https://example.com/a?b=1") // true
 */
export function isHttpUrl(value: string | null | undefined): boolean {
  if (typeof value !== "string" || value === "") return false;
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}
