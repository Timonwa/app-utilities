// Loops rather than /\/+$/, which backtracks quadratically on a long run of slashes.
function trimLeadingSlashes(text: string): string {
  let start = 0;
  while (text[start] === "/") start += 1;
  return text.slice(start);
}

function trimTrailingSlashes(text: string): string {
  let end = text.length;
  while (end > 0 && text[end - 1] === "/") end -= 1;
  return text.slice(0, end);
}

/**
 * Joins a base URL and path segments with exactly one `/` between each, whatever
 * slashes they arrive with. `new URL(path, base)` is the wrong tool here: a leading `/`
 * replaces the base's own path, so ".../v1" + "/users" loses the "/v1". Empty segments
 * are skipped, a trailing slash on the last segment is kept, and nothing is encoded.
 *
 * @example joinUrlPath("https://api.example.com/v1/", "/users/", "42") // "https://api.example.com/v1/users/42"
 */
export function joinUrlPath(
  base: string | null | undefined,
  ...segments: ReadonlyArray<string | null | undefined>
): string {
  const baseText = String(base ?? "");
  let url = trimTrailingSlashes(baseText);
  const isRootBase = baseText !== "" && url === "";
  let hasJoinedSegment = false;

  segments.forEach((segment, index) => {
    const isLast = index === segments.length - 1;
    const withoutLeading = trimLeadingSlashes(String(segment ?? ""));
    const trimmedSegment = trimTrailingSlashes(withoutLeading);
    if (trimmedSegment === "") return;
    const pathPart =
      isLast && withoutLeading.endsWith("/") ? `${trimmedSegment}/` : trimmedSegment;
    url = url === "" && !isRootBase ? pathPart : `${url}/${pathPart}`;
    hasJoinedSegment = true;
  });

  return hasJoinedSegment ? url : baseText;
}
