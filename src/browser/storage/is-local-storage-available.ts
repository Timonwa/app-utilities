import { isBrowserStorageAvailable } from "./_shared.js";

/**
 * Checks whether localStorage is available in the current environment; `false` outside
 * a browser and where the browser blocks it. A store that is full but readable counts as
 * available, and the probe never touches an existing key.
 *
 * @example isLocalStorageAvailable() // false during server rendering
 */
export function isLocalStorageAvailable(): boolean {
  return isBrowserStorageAvailable("local");
}
