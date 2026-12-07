import {
  countTransformSegments,
  SIGNATURE_SEGMENT,
  UPLOAD_MARKER,
  VERSION_SEGMENT,
} from "./_shared.js";
import { isCloudinaryUrl } from "./is-cloudinary-url.js";

/**
 * Recovers the `public_id` from a delivery URL — the inverse of `buildCloudinaryUrl`.
 * Everything after the version (`v123`) is the id; without one, the signature and leading
 * components made of known transformation parameters are skipped, so a first folder that reads
 * as one (`c_x/`) is ambiguous. Drops an image or video extension; keeps a `/raw/` one.
 *
 * @example extractPublicIdFromCloudinaryUrl("https://res.cloudinary.com/demo/image/upload/w_300/v1712345/events/e1/p2.jpg") // "events/e1/p2"
 */
export function extractPublicIdFromCloudinaryUrl(url: string): string | undefined {
  if (!isCloudinaryUrl(url)) return undefined;

  const markerIndex = url.indexOf(UPLOAD_MARKER);
  if (markerIndex === -1) return undefined;

  const segments = url
    .slice(markerIndex + UPLOAD_MARKER.length)
    .split(/[?#]/)[0] // query and fragment are not part of the id
    ?.split("/")
    .filter(Boolean);
  if (!segments?.length) return undefined;

  const versionIndex = segments
    .slice(0, -1)
    .findIndex((segment) => VERSION_SEGMENT.test(segment));

  let start = versionIndex + 1;
  if (versionIndex === -1) {
    start = SIGNATURE_SEGMENT.test(segments[0] ?? "") ? 1 : 0;
    start += countTransformSegments(segments.slice(start));
  }

  const path = segments.slice(start).join("/");
  if (!path) return undefined;

  // A raw asset's extension is part of its public id; an image's or video's is the format.
  if (url.slice(0, markerIndex).endsWith("/raw")) return path;
  return path.replace(/\.[a-z0-9]+$/i, "");
}
