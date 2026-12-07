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
const AUTO_OPTIMIZATION_PART = /^(?:f_auto|q_auto)(?::[a-z]+)?$/;

/**
 * Whether a path segment is a transformation component (`c_fill,w_300`, `w_0.5`,
 * `e_blur:1000`, `t_card_v1`) rather than part of the asset path: every comma-separated
 * part must start with a known parameter key.
 */
export function isTransformSegment(segment: string): boolean {
  if (!segment) return false;
  return segment.split(",").every((part) => TRANSFORMATION_PARAMETER.test(part));
}

// `f_auto`, `q_auto:best` and the combined `f_auto,q_auto` all count.
function isAutoOptimizationSegment(segment: string): boolean {
  return segment.split(",").every((part) => AUTO_OPTIMIZATION_PART.test(part));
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

const readParameterKey = (part: string): string => part.split("_", 1)[0] ?? "";

interface TransformableChain {
  head: string;
  segments: string[];
  chainLength: number;
  insertAt: number;
}

/**
 * An `upload` or `fetch` URL's path split around its transformation chain, with `insertAt`
 * before a trailing `f_auto`/`q_auto` run. `undefined` when the URL can't take a transform:
 * not Cloudinary, another delivery type, or signed (`s--…--`), which an edit would invalidate.
 */
function readTransformableChain(url: unknown): TransformableChain | undefined {
  if (!hasCloudinaryHost(url)) return undefined;
  const parts = splitCloudinaryDeliveryUrl(url);
  if (parts?.deliveryType !== "upload" && parts?.deliveryType !== "fetch")
    return undefined;

  const segments = parts.tail.split("/");
  const hasAsset = Boolean(segments.at(-1)?.split(/[?#]/, 1)[0]);
  if (!hasAsset || SIGNATURE_SEGMENT.test(segments[0] ?? "")) return undefined;

  const chainLength = countTransformSegments(segments);
  let insertAt = chainLength;
  while (insertAt > 0 && isAutoOptimizationSegment(segments[insertAt - 1] ?? "")) {
    insertAt -= 1;
  }
  return { head: parts.head, segments, chainLength, insertAt };
}

/**
 * Inserts `transform` into an `upload` or `fetch` URL after its chain but before a trailing
 * `f_auto`/`q_auto` run, so those stay last; `closingSteps` then end the chain, each replacing
 * the trailing parameter it sets. `undefined` when the URL can't take a transform.
 */
export function insertCloudinaryTransform(
  url: unknown,
  transform: string,
  closingSteps: readonly string[] = [],
): string | undefined {
  const chain = readTransformableChain(url);
  if (!chain) return undefined;
  const { head, segments, chainLength, insertAt } = chain;

  const closingKeys = new Set(closingSteps.map(readParameterKey));
  const keptAutoSteps = segments
    .slice(insertAt, chainLength)
    .map((segment) =>
      segment
        .split(",")
        .filter((part) => !closingKeys.has(readParameterKey(part)))
        .join(","),
    )
    .filter(Boolean);

  return `${head}${[
    ...segments.slice(0, insertAt),
    transform,
    ...keptAutoSteps,
    ...closingSteps,
    ...segments.slice(chainLength),
  ].join("/")}`;
}

// Crop modes whose output is never wider than `w_`; `mfit` and `mpad` can leave it wider.
const WIDTH_BOUNDING_CROP_MODES = new Set([
  "auto",
  "auto_pad",
  "crop",
  "fill",
  "fill_pad",
  "fit",
  "lfill",
  "limit",
  "lpad",
  "pad",
  "scale",
  "thumb",
]);
const BOUNDED_COMPONENT_KEYS = new Set([
  "ar",
  "b",
  "c",
  "f",
  "g",
  "h",
  "q",
  "w",
  "x",
  "y",
]);
const PIXEL_WIDTH = /^[1-9]\d{0,5}$/;

function readParameters(segment: string): Map<string, string> {
  const parameters = new Map<string, string>();
  for (const part of segment.split(",")) {
    const separator = part.indexOf("_");
    parameters.set(part.slice(0, separator), part.slice(separator + 1));
  }
  return parameters;
}

/**
 * The widest the URL's chain can deliver, when its last step before `f_auto`/`q_auto` is a
 * plain crop or resize with a pixel `w_` (`c_fill,w_300`); `undefined` when that can't be
 * told, as with `dpr_`, an effect, or a step inside an overlay. Each component acts on the
 * previous one's result, so a `c_limit` chained after it can't deliver more.
 */
export function readCloudinaryChainMaxWidth(url: unknown): number | undefined {
  const chain = readTransformableChain(url);
  if (!chain || chain.insertAt === 0) return undefined;

  // Components between `l_`/`u_` and `fl_layer_apply` act on the overlay, not the image.
  let isInsideLayer = false;
  for (const segment of chain.segments.slice(0, chain.insertAt)) {
    const parameters = readParameters(segment);
    const appliesLayer =
      parameters.get("fl")?.split(".").includes("layer_apply") ?? false;
    if (appliesLayer) isInsideLayer = false;
    else if (parameters.has("l") || parameters.has("u")) isInsideLayer = true;
  }
  if (isInsideLayer) return undefined;

  const last = readParameters(chain.segments[chain.insertAt - 1] ?? "");
  const width = last.get("w") ?? "";
  const cropMode = last.get("c") ?? "scale";
  const isBounded =
    PIXEL_WIDTH.test(width) &&
    WIDTH_BOUNDING_CROP_MODES.has(cropMode) &&
    [...last.keys()].every((key) => BOUNDED_COMPONENT_KEYS.has(key));
  return isBounded ? Number(width) : undefined;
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
