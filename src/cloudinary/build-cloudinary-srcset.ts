import { insertCloudinaryResize } from "./_shared.js";
import { DEFAULT_RESPONSIVE_WIDTHS } from "./default-responsive-widths.js";

/**
 * A `srcset` value with one `c_limit,w_<width>/f_auto/q_auto` candidate per width, in the
 * order given; the `w` descriptor lets the browser pick for screen density, so no `dpr_auto`.
 * Widths that aren't positive whole numbers are skipped. `""` for a URL that can't take a
 * transform (not Cloudinary, signed, or another delivery type), so the attribute can be omitted.
 *
 * @example buildCloudinarySrcset("https://res.cloudinary.com/demo/image/upload/v1/a.jpg", [480]) // "https://res.cloudinary.com/demo/image/upload/c_limit,w_480/f_auto/q_auto/v1/a.jpg 480w"
 */
export function buildCloudinarySrcset(
  url: string | null | undefined,
  widths: readonly number[] | null | undefined = DEFAULT_RESPONSIVE_WIDTHS,
): string {
  const candidates: string[] = [];
  for (const width of widths ?? []) {
    if (!Number.isSafeInteger(width) || width <= 0) continue;
    const resized = insertCloudinaryResize(url, width);
    if (resized === undefined) return "";
    candidates.push(`${resized} ${width}w`);
  }
  return candidates.join(", ");
}
