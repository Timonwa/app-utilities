import {
  countTransformSegments,
  hasCloudinaryHost,
  isUrlBreakingCharacterCode,
  SIGNATURE_SEGMENT,
  splitCloudinaryDeliveryUrl,
  VERSION_SEGMENT,
} from "./_shared.js";

const DELIVERY_TYPES_WITH_PUBLIC_ID = new Set(["upload", "private", "authenticated"]);
const PERCENT_ESCAPE = /%([0-9a-f]{2})/gi;

// Only what buildCloudinaryUrl encodes, so `%26` and other escapes in a stored id survive.
function decodePublicId(path: string): string {
  return path.replace(PERCENT_ESCAPE, (percentEscape, hex: string) => {
    const code = Number.parseInt(hex, 16);
    return isUrlBreakingCharacterCode(code) ? String.fromCharCode(code) : percentEscape;
  });
}

/**
 * Recovers the `public_id` from an `upload`, `private` or `authenticated` delivery URL, the
 * inverse of `buildCloudinaryUrl`; `undefined` for `fetch` and other URLs. Everything after the
 * first version (`v123`) is the id; without one, a signature and leading transformation components
 * are skipped, so a version-less URL whose first folder reads as one (`e_commerce/`) loses it. Drops
 * an image or video extension, keeps a `/raw/` one, and decodes only the escapes it encodes.
 *
 * @example extractPublicIdFromCloudinaryUrl("https://res.cloudinary.com/demo/image/upload/c_limit,w_800/v1712345678/blog%20covers/post-42.jpg") // "blog covers/post-42"
 */
export function extractPublicIdFromCloudinaryUrl(
  url: string | null | undefined,
): string | undefined {
  if (!hasCloudinaryHost(url)) return undefined;

  const parts = splitCloudinaryDeliveryUrl(url);
  if (!parts || !DELIVERY_TYPES_WITH_PUBLIC_ID.has(parts.deliveryType)) return undefined;

  const segments = parts.tail.split(/[?#]/, 1)[0]?.split("/").filter(Boolean);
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
  const publicId = parts.assetType === "raw" ? path : path.replace(/\.[a-z0-9]+$/i, "");
  return decodePublicId(publicId);
}
