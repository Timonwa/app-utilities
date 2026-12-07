import { insertCloudinaryTransform } from "./_shared.js";

/**
 * Inserts a transform into an `upload` or `fetch` delivery URL as its own step, after the chain
 * already there but before a trailing `f_auto`/`q_auto`, which stay last; never inside a fetched
 * remote URL. Returns the URL unchanged for an empty transform or a URL that can't take one: not
 * Cloudinary, another delivery type, or signed (`s--…--`), whose signature an edit would break.
 *
 * @example applyCloudinaryTransform("https://res.cloudinary.com/demo/image/upload/f_auto/q_auto/v1/a.jpg", "e_grayscale") // "https://res.cloudinary.com/demo/image/upload/e_grayscale/f_auto/q_auto/v1/a.jpg"
 */
export function applyCloudinaryTransform(
  url: string | null | undefined,
  transform: string | null | undefined,
): string {
  const step = String(transform ?? "").trim();
  if (step === "") return url ?? "";
  return insertCloudinaryTransform(url, step) ?? url ?? "";
}
