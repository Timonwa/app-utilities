export interface StorageItemWithExpiry<T> {
  value: T;
  expiry: number;
}

/**
 * Returns the page's localStorage or sessionStorage, or `undefined` without a browser
 * or when the browser blocks access.
 */
export function getBrowserStorage(kind: "local" | "session"): Storage | undefined {
  // Node 25+ has a process-wide sessionStorage without a window; using it during SSR leaks one user's data to the next request.
  if (typeof window === "undefined") return undefined;
  try {
    // Safari with storage blocked and sandboxed iframes throw on access instead of returning null.
    return (kind === "local" ? window.localStorage : window.sessionStorage) ?? undefined;
  } catch {
    return undefined;
  }
}
