import { writeStorageJson } from "./_shared.js";

/**
 * Sets an item in sessionStorage as JSON, returning `true` when written. Returns `false` outside a
 * browser, for a `null` key, when storage is full or blocked, or for a value JSON can't serialize;
 * `undefined` removes the key. Never store tokens or personal data: any script on the page can read it.
 *
 * @example setSessionStorageItem("checkout-step", 2) // true
 */
export function setSessionStorageItem<T>(
  key: string | null | undefined,
  value: T,
): boolean {
  return writeStorageJson("session", key, value);
}
