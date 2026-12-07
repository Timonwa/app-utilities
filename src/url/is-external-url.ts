/**
 * Whether a link leaves the given origin. `https://other.com`, protocol-relative
 * `//other.com`, `mailto:` and `tel:` are external; `/about`, `#top`, `?q=1` and
 * same-origin absolute URLs are not. A subdomain is a different origin. `false` when
 * either argument cannot be parsed.
 *
 * @example isExternalUrl("https://github.com/timonwa", "https://timonwa.com") // true
 */
export function isExternalUrl(href: string, origin: string): boolean {
  try {
    const base = new URL(origin);
    return new URL(String(href ?? ""), base).origin !== base.origin;
  } catch {
    return false;
  }
}
