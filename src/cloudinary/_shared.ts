export const CLOUDINARY_HOST = "res.cloudinary.com";
export const UPLOAD_MARKER = "/upload/";

// The parameter keys in Cloudinary's transformation reference, plus `$name` user variables.
// Matching known keys, not any `word_word`, keeps a folder like `user_uploads/` out of the chain.
const TRANSFORMATION_PARAMETER =
  /^(?:a|ac|af|ar|b|bl|bo|br|c|co|cs|d|dl|dn|dpr|du|e|eo|f|fl|fps|g|h|if|ki|l|o|pg|q|r|so|sp|t|u|vc|vs|w|x|y|z|\$[a-zA-Z][a-zA-Z0-9]*)_./;

export const VERSION_SEGMENT = /^v\d+$/;
export const SIGNATURE_SEGMENT = /^s--[\w-]+--$/;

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
