import { insertCloudinaryResize } from "./_shared.js";

/**
 * The image at most `width` pixels wide, as `c_limit,w_<width>/f_auto/q_auto` inserted like
 * `applyCloudinaryTransform`: `c_limit` never upscales, and `f_auto`/`q_auto` end the URL,
 * replacing ones it already ends with, apart or combined (`f_auto,q_auto`). Pair it with a
 * `srcset` for dense screens. Returns the URL unchanged for a width that isn't a positive whole
 * number or a URL that can't take a transform.
 *
 * @example buildCloudinaryResizedUrl("https://res.cloudinary.com/demo/image/upload/v1/a.jpg", 768) // "https://res.cloudinary.com/demo/image/upload/c_limit,w_768/f_auto/q_auto/v1/a.jpg"
 */
export function buildCloudinaryResizedUrl(
  url: string | null | undefined,
  width: number,
): string {
  return insertCloudinaryResize(url, width) ?? url ?? "";
}
