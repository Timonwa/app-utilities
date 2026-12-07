import { CLOUDINARY_HOST } from "./_shared.js";

/**
 * Checks whether a URL is served from the Cloudinary delivery host (res.cloudinary.com) over
 * `https:`, `http:` or a protocol-relative `//`. The hostname must match exactly, so
 * `res.cloudinary.com.evil.example` and a URL that only mentions the host in its query are
 * `false`, as are other relative and unparseable URLs.
 *
 * @example isCloudinaryUrl("https://res.cloudinary.com/demo/image/upload/a.jpg") // true
 */
export function isCloudinaryUrl(url: string | null | undefined): boolean {
  if (typeof url !== "string") return false;
  try {
    // The base only resolves a protocol-relative URL; any other relative URL is rejected.
    const parsed = url.startsWith("//")
      ? new URL(url, "https://placeholder.invalid")
      : new URL(url);
    const isWebProtocol = parsed.protocol === "https:" || parsed.protocol === "http:";
    return isWebProtocol && parsed.hostname === CLOUDINARY_HOST;
  } catch {
    return false;
  }
}
