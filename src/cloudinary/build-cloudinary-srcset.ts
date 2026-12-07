import { insertCloudinaryResize, readCloudinaryChainMaxWidth } from "./_shared.js";
import { DEFAULT_RESPONSIVE_WIDTHS } from "./default-responsive-widths.js";

/**
 * A `srcset` value with one `c_limit,w_<width>/f_auto/q_auto` candidate per width, in the
 * order given; the `w` descriptor lets the browser pick for screen density, so no `dpr_auto`.
 * A URL already cropped to a pixel width (`c_fill,w_300`) can't deliver more, so wider widths
 * become one candidate at that width. Widths that aren't positive whole numbers are skipped; `""`
 * for a URL that can't take a transform. Build it from the original URL, not a resized one.
 *
 * @example buildCloudinarySrcset("https://res.cloudinary.com/demo/image/upload/v1/a.jpg", [480]) // "https://res.cloudinary.com/demo/image/upload/c_limit,w_480/f_auto/q_auto/v1/a.jpg 480w"
 */
export function buildCloudinarySrcset(
  url: string | null | undefined,
  widths: readonly number[] | null | undefined = DEFAULT_RESPONSIVE_WIDTHS,
): string {
  const maxWidth = readCloudinaryChainMaxWidth(url);
  const usableWidths: number[] = [];
  let isCapped = false;
  for (const width of widths ?? []) {
    if (!Number.isSafeInteger(width) || width <= 0) continue;
    if (maxWidth !== undefined && width > maxWidth) isCapped = true;
    else usableWidths.push(width);
  }
  if (isCapped && maxWidth !== undefined && !usableWidths.includes(maxWidth)) {
    usableWidths.push(maxWidth);
  }

  const candidates: string[] = [];
  for (const width of usableWidths) {
    const resized = insertCloudinaryResize(url, width);
    if (resized === undefined) return "";
    candidates.push(`${resized} ${width}w`);
  }
  return candidates.join(", ");
}
