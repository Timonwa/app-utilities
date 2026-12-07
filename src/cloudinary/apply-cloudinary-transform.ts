import { countTransformSegments, UPLOAD_MARKER } from "./_shared.js";
import { isCloudinaryUrl } from "./is-cloudinary-url.js";

/**
 * Inserts a transform into an existing Cloudinary URL as its own step, after any transformation
 * chain already there and before the version and public id. Returns the URL untouched if it
 * isn't a Cloudinary URL or has no upload segment, so it is safe across a mixed list of sources.
 *
 * @example applyCloudinaryTransform("https://res.cloudinary.com/d/image/upload/v1/a.jpg", "w_40") // "https://res.cloudinary.com/d/image/upload/w_40/v1/a.jpg"
 */
export function applyCloudinaryTransform(url: string, transform: string): string {
  if (!isCloudinaryUrl(url)) return url;

  const markerIndex = url.indexOf(UPLOAD_MARKER);
  if (markerIndex === -1) return url;

  const head = url.slice(0, markerIndex + UPLOAD_MARKER.length);
  const tail = url.slice(markerIndex + UPLOAD_MARKER.length);

  const segments = tail.split("/");
  const chainLength = countTransformSegments(segments);
  if (chainLength === 0) return `${head}${transform}/${tail}`;

  // Merging into an existing component would mix conflicting crops into one step (a 400).
  segments.splice(chainLength, 0, transform);
  return `${head}${segments.join("/")}`;
}
