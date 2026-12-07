import { joinUrlPath } from "./join-url-path.js";

export interface GetOgImageUrlOptions {
  path?: string;
  siteUrl: string;
  title?: string;
  subtitle?: string;
  coverImage?: string | null;
}

/**
 * The Open Graph image URL for a page: `coverImage` when set, otherwise `siteUrl` joined to
 * the image endpoint (`path`, default `/api/og`) with `title` and `subtitle` as query params.
 * `siteUrl` may end in a slash; `null` options are `""`.
 *
 * @example getOgImageUrl({ siteUrl: "https://example.com", title: "Privacy" }) // "https://example.com/api/og?title=Privacy"
 */
export function getOgImageUrl(options: GetOgImageUrlOptions | null | undefined): string {
  if (!options) return "";
  const { siteUrl, title, subtitle, coverImage, path = "/api/og" } = options;
  if (coverImage) return coverImage;

  const params = new URLSearchParams();
  if (title) params.set("title", title);
  if (subtitle) params.set("subtitle", subtitle);

  const query = params.toString();
  const base = String(siteUrl ?? "");
  // joinUrlPath drops the leading slash when the base is empty, which would turn a root-relative path relative.
  const endpoint = base === "" ? path : joinUrlPath(base, path);
  return `${endpoint}${query ? `?${query}` : ""}`;
}
