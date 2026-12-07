/**
 * Joins path segments into a Cloudinary `public_id`, dropping empty, `null` and `undefined`
 * segments and replacing the characters Cloudinary treats specially in a URL. The shape is
 * the caller's decision; the escaping is not. `buildCloudinaryUrl` versions every id with a
 * folder, so a `v2/` or `e_commerce/` folder reads back; fixed-folder mode rejects `v2` folders.
 *
 * @example buildCloudinaryPublicId(["events", "ev_1", "ph_2"]) // "events/ev_1/ph_2"
 * @example buildCloudinaryPublicId(["users", "a b?c"]) // "users/a-b-c"
 */
export function buildCloudinaryPublicId(
  segments: ReadonlyArray<string | number | null | undefined> | null | undefined,
): string {
  return (
    (segments ?? [])
      .filter((segment) => segment != null)
      // ? & # % + and whitespace either terminate a URL early or need encoding.
      .map((segment) =>
        trimHyphens(
          String(segment)
            .trim()
            .replace(/[?&#%+\s]+/g, "-"),
        ),
      )
      .filter(Boolean)
      .join("/")
  );
}

// A loop, not /^-+|-+$/: that regex is quadratic on a long run of hyphens.
function trimHyphens(value: string): string {
  let start = 0;
  let end = value.length;
  while (start < end && value[start] === "-") start += 1;
  while (end > start && value[end - 1] === "-") end -= 1;
  return value.slice(start, end);
}
