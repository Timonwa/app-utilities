import { insertCloudinaryTransform } from "./_shared.js";

/**
 * A tiny, heavily blurred version to show behind the real image while it loads:
 * `c_limit,w_40/e_blur:1000/f_auto/q_auto:low` inserted like `applyCloudinaryTransform`,
 * replacing an `f_auto`/`q_auto` the URL already ends with, apart or combined. Returns the URL
 * unchanged when it can't take a transform.
 *
 * @example buildCloudinaryBlurUrl("https://res.cloudinary.com/demo/image/upload/v1/a.jpg") // "https://res.cloudinary.com/demo/image/upload/c_limit,w_40/e_blur:1000/f_auto/q_auto:low/v1/a.jpg"
 */
export function buildCloudinaryBlurUrl(url: string | null | undefined): string {
  return (
    insertCloudinaryTransform(url, "c_limit,w_40/e_blur:1000", [
      "f_auto",
      "q_auto:low",
    ]) ??
    url ??
    ""
  );
}
