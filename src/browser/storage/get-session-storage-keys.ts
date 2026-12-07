import { getBrowserStorageKeys } from "./_shared.js";

/**
 * Gets every key in sessionStorage, including ones named like a Storage member (`length`), or `[]`
 * outside a browser and where the browser blocks storage.
 *
 * @example getSessionStorageKeys() // ["checkout-step"]
 */
export function getSessionStorageKeys(): string[] {
  return getBrowserStorageKeys("session");
}
