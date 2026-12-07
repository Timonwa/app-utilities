import { writeStorageJson } from "./_shared.js";

/**
 * Sets an item in localStorage as JSON, returning `true` when written. Returns `false` outside a
 * browser, for a `null` key, when storage is full or blocked, or for a value JSON can't serialize;
 * `undefined` removes the key. Never store tokens or personal data: any script on the page can read it.
 *
 * @example setLocalStorageItem("theme", "dark") // true
 */
export function setLocalStorageItem<T>(
  key: string | null | undefined,
  value: T,
): boolean {
  return writeStorageJson("local", key, value);
}
