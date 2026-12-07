// The lookarounds stop a match inside a longer hex run, which is some other id, not a UUID.
const UUID_IN_TEXT =
  /(?<![0-9a-f])[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![0-9a-f])/i;

/**
 * Pulls the first UUID out of a path, URL or storage key, wherever it sits, in its original case.
 *
 * A UUID-shaped run inside a longer hex string is skipped. Returns `undefined` when there is
 * none, and for `null` or `undefined`.
 *
 * @example extractUuidFromPath("/f/3f2504e0-4f89-11d3-9a0c-0305e82c3301/raw/a.jpg") // "3f2504e0-4f89-11d3-9a0c-0305e82c3301"
 */
export function extractUuidFromPath(path: string | null | undefined): string | undefined {
  return UUID_IN_TEXT.exec(String(path ?? ""))?.[0];
}
