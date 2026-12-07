/**
 * Splits a string into words on whitespace, hyphens, underscores, and camelCase
 * humps — but never between a letter and a digit, so "v2" and "api2" stay intact.
 */
export function splitWords(value: string): string[] {
  // A lookahead, not `([A-Z]+)([A-Z][a-z])`, which backtracks quadratically on a run of capitals.
  return value
    .replace(/([A-Z])(?=[A-Z][a-z])/g, "$1 ") // XMLHttp -> XML Http
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2") // helloWorld -> hello World
    .split(/[\s\-_.]+/) // "." too, so "user.first_name" title-cases correctly
    .filter(Boolean);
}

const UUID_LENGTH = 36;
const TRAILING_UUID =
  /(?:^|-)[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function decodeSlug(slug: string | null | undefined): string {
  const raw = String(slug ?? "");
  try {
    return decodeURIComponent(raw);
  } catch {
    // A stray `%` in a route segment is not worth a 500; read the slug as typed.
    return raw;
  }
}

/**
 * Splits a URL-decoded `name-id` slug at the last hyphen, or before a trailing UUID,
 * whose own hyphens would otherwise be read as the separator.
 */
export function splitSlugIntoNameAndId(slug: string | null | undefined): {
  name: string;
  id: string;
} {
  const decoded = decodeSlug(slug);
  if (TRAILING_UUID.test(decoded)) {
    const separatorIndex = decoded.length - UUID_LENGTH - 1;
    return {
      name: decoded.slice(0, Math.max(0, separatorIndex)),
      id: decoded.slice(-UUID_LENGTH),
    };
  }
  const lastHyphenIndex = decoded.lastIndexOf("-");
  if (lastHyphenIndex === -1) return { name: "", id: decoded };
  return {
    name: decoded.slice(0, lastHyphenIndex),
    id: decoded.slice(lastHyphenIndex + 1),
  };
}
