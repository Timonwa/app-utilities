const PARSE_BASE = "http://localhost";
const SCHEME_REGEX = /^[A-Za-z][A-Za-z0-9+.-]*:/;

const isProtocolRelative = (path: string): boolean =>
  path.startsWith("//") || path.startsWith("/\\");

// Reads the first path segment as a URL would its scheme, so `/javascript:x` and an encoded
// `/a%3A/b` fall back while a colon later on (`/time/12:30`, `?next=https://x`) is fine.
function hasLeadingScheme(path: string): boolean {
  const afterSlash = path.slice(1);
  let end = afterSlash.length;
  for (const delimiter of ["/", "?", "#"]) {
    const index = afterSlash.indexOf(delimiter);
    if (index !== -1 && index < end) end = index;
  }
  return SCHEME_REGEX.test(afterSlash.slice(0, end));
}

// Dot segments can normalize to `//host` (`/.//evil.com`), so check what a URL parser makes of it.
function staysSameOrigin(path: string): boolean {
  try {
    const url = new URL(path, PARSE_BASE);
    return url.origin === PARSE_BASE && !isProtocolRelative(url.pathname);
  } catch {
    return false;
  }
}

function isSafePath(path: string): boolean {
  return (
    path.startsWith("/") &&
    !isProtocolRelative(path) &&
    !hasLeadingScheme(path) &&
    staysSameOrigin(path)
  );
}

/**
 * Validates a `?redirect=...` value before sending the user to it, returning it unchanged
 * when it is a same-origin path and `fallback` otherwise. Rejects `//evil.com`, `/\evil.com`,
 * a scheme, percent-encoded variants (`/%2F%2Fevil.com`) and dot segments that resolve to
 * `//evil.com` (`/.//evil.com`), checking the raw and decoded value; colons later in the
 * path or query (`/time/12:30`) are fine.
 *
 * @example getSafeRedirectPath("/account", "/") // "/account"
 */
export function getSafeRedirectPath(
  redirect: string | null | undefined,
  fallback: string,
): string {
  if (!redirect) return fallback;

  let decoded: string;
  try {
    decoded = decodeURIComponent(redirect);
  } catch {
    return fallback;
  }

  return isSafePath(redirect) && isSafePath(decoded) ? redirect : fallback;
}
