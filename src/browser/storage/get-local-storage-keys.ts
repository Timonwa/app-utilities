import { getBrowserStorageKeys } from "./_shared.js";

/**
 * Gets every key in localStorage, including ones named like a Storage member (`length`), or `[]`
 * outside a browser and where the browser blocks storage.
 *
 * @example getLocalStorageKeys() // ["theme", "dismissed-banner"]
 */
export function getLocalStorageKeys(): string[] {
  return getBrowserStorageKeys("local");
}
