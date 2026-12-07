import { isBrowserStorageAvailable } from "./_shared.js";

/**
 * Checks whether sessionStorage is available in the current environment; `false` outside
 * a browser and where the browser blocks it. A store that is full but readable counts as
 * available, and the probe never touches an existing key.
 *
 * @example isSessionStorageAvailable() // false during server rendering
 */
export function isSessionStorageAvailable(): boolean {
  return isBrowserStorageAvailable("session");
}
