export const CLOUDINARY_HOST = "res.cloudinary.com";

export interface CloudinaryDeliveryUrlParts {
  head: string;
  assetType: string;
  deliveryType: string;
  tail: string;
}

/** Whether a URL is on the Cloudinary delivery host over `https:`, `http:` or `//`. */
export function hasCloudinaryHost(url: unknown): url is string {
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

/**
 * Splits a delivery URL at `/<cloud_name>/<asset_type>/<delivery_type>/`, read by position
 * rather than by searching for `/upload/`, which a folder or a fetched remote URL can contain.
 * `head` ends with that slash and `tail` is the rest, query included; `undefined` when the
 * path has fewer than three segments followed by a slash.
 */
export function splitCloudinaryDeliveryUrl(
  url: string,
): CloudinaryDeliveryUrlParts | undefined {
  const schemeEnd = url.indexOf(":");
  let authorityStart = 2;
  if (!url.startsWith("//")) {
    if (schemeEnd === -1 || !url.startsWith("//", schemeEnd + 1)) return undefined;
    authorityStart = schemeEnd + 3;
  }

  let position = url.indexOf("/", authorityStart);
  if (position === -1 || /[?#]/.test(url.slice(authorityStart, position))) {
    return undefined;
  }

  // A doubled slash leaves an empty segment, which doesn't count as a path name.
  const names: string[] = [];
  while (names.length < 3) {
    const nextSlash = url.indexOf("/", position + 1);
    if (nextSlash === -1) return undefined;
    const segment = url.slice(position + 1, nextSlash);
    if (segment.includes("?") || segment.includes("#")) return undefined;
    if (segment) names.push(segment);
    position = nextSlash;
  }

  return {
    head: url.slice(0, position + 1),
    assetType: names[1] ?? "",
    deliveryType: names[2] ?? "",
    tail: url.slice(position + 1),
  };
}

// The parameter keys in Cloudinary's transformation reference, plus `$name` user variables.
// Matching known keys, not any `word_word`, keeps a folder like `user_uploads/` out of the chain.
const TRANSFORMATION_PARAMETER =
  /^(?:a|ac|af|ar|b|bl|bo|br|c|co|cs|d|dl|dn|dpr|du|e|eo|f|fl|fps|g|h|if|ki|l|o|pg|q|r|so|sp|t|u|vc|vs|w|x|y|z|\$[a-zA-Z][a-zA-Z0-9]*)_./;

export const VERSION_SEGMENT = /^v\d+$/;
export const SIGNATURE_SEGMENT = /^s--[\w-]+--$/;
const AUTO_OPTIMIZATION_SEGMENT = /^(?:f_auto|q_auto)(?::[a-z]+)?$/;

/**
 * Whether a path segment is a transformation component (`c_fill,w_300`, `w_0.5`,
 * `e_blur:1000`, `t_card_v1`) rather than part of the asset path: every comma-separated
 * part must start with a known parameter key.
 */
export function isTransformSegment(segment: string): boolean {
  if (!segment) return false;
  return segment.split(",").every((part) => TRANSFORMATION_PARAMETER.test(part));
}

/** How many leading segments form the transformation chain; never the last segment, which
 *  is always the asset. */
export function countTransformSegments(segments: readonly string[]): number {
  let count = 0;
  while (count < segments.length - 1 && isTransformSegment(segments[count] ?? "")) {
    count += 1;
  }
  return count;
}

const readParameterKey = (segment: string): string => segment.split("_", 1)[0] ?? "";

/**
 * Inserts `transform` into an `upload` or `fetch` URL after its chain but before a trailing
 * `f_auto`/`q_auto` run, so those stay last; `closingSteps` then end the chain, each replacing a
 * trailing step that sets the same parameter. `undefined` when the URL can't take a transform:
 * not Cloudinary, another delivery type, or signed (`s--…--`), which an edit would invalidate.
 */
export function insertCloudinaryTransform(
  url: unknown,
  transform: string,
  closingSteps: readonly string[] = [],
): string | undefined {
  if (!hasCloudinaryHost(url)) return undefined;
  const parts = splitCloudinaryDeliveryUrl(url);
  if (parts?.deliveryType !== "upload" && parts?.deliveryType !== "fetch")
    return undefined;

  const segments = parts.tail.split("/");
  const hasAsset = Boolean(segments.at(-1)?.split(/[?#]/, 1)[0]);
  if (!hasAsset || SIGNATURE_SEGMENT.test(segments[0] ?? "")) return undefined;

  const chainLength = countTransformSegments(segments);
  let insertAt = chainLength;
  while (insertAt > 0 && AUTO_OPTIMIZATION_SEGMENT.test(segments[insertAt - 1] ?? "")) {
    insertAt -= 1;
  }
  const closingKeys = new Set(closingSteps.map(readParameterKey));
  const keptAutoSteps = segments
    .slice(insertAt, chainLength)
    .filter((segment) => !closingKeys.has(readParameterKey(segment)));

  return `${parts.head}${[
    ...segments.slice(0, insertAt),
    transform,
    ...keptAutoSteps,
    ...closingSteps,
    ...segments.slice(chainLength),
  ].join("/")}`;
}

// `f_auto` and `q_auto` close every resized URL as their own components (Cloudinary's guidance).
export const OPTIMIZATION_STEPS = ["f_auto", "q_auto"] as const;

/** `c_limit,w_<width>/f_auto/q_auto` inserted, or `undefined` for a width that isn't a whole
 *  number of pixels or a URL that can't take a transform. */
export function insertCloudinaryResize(url: unknown, width: unknown): string | undefined {
  if (typeof width !== "number" || !Number.isSafeInteger(width) || width <= 0) {
    return undefined;
  }
  return insertCloudinaryTransform(url, `c_limit,w_${width}`, OPTIMIZATION_STEPS);
}

/** The characters `buildCloudinaryUrl` percent-encodes in a public id, and the only ones
 *  `extractPublicIdFromCloudinaryUrl` decodes, so the two round-trip. */
export function isUrlBreakingCharacterCode(code: number): boolean {
  return code <= 0x20 || code === 0x7f || code === 0x3f || code === 0x23 || code === 0x5c;
}
