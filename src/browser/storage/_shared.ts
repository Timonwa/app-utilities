export type BrowserStorageKind = "local" | "session";

export type StorageKey = string | null | undefined;

export interface StorageItemReadOptions<T> {
  defaultValue?: T;
  validate?: (value: unknown) => value is T;
}

export interface StorageItemWithExpiry<T> {
  value: T;
  expiry: number;
}

/**
 * Returns the page's localStorage or sessionStorage, or `undefined` without a browser
 * or when the browser blocks access.
 */
export function getBrowserStorage(kind: BrowserStorageKind): Storage | undefined {
  // Node 25+ has a process-wide sessionStorage without a window; using it during SSR leaks one user's data to the next request.
  if (typeof window === "undefined") return undefined;
  try {
    // Safari with storage blocked and sandboxed iframes throw on access instead of returning null.
    return (kind === "local" ? window.localStorage : window.sessionStorage) ?? undefined;
  } catch {
    return undefined;
  }
}

function isStorageItemWithExpiry(
  value: unknown,
): value is StorageItemWithExpiry<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.hasOwn(value, "value") &&
    "expiry" in value &&
    typeof value.expiry === "number" &&
    Number.isFinite(value.expiry)
  );
}

// JSON.parse never yields `undefined`, so it is free to mean "missing or unparseable".
function parseStoredJson(serialized: string): unknown {
  try {
    return JSON.parse(serialized);
  } catch {
    return undefined;
  }
}

// A `null` key would be stored as the text "null", so a missing key reads and writes nothing.
function getUsableStorageKey(key: StorageKey): key is string {
  return typeof key === "string";
}

/** The stored value, or `defaultValue` when it is missing or fails `validate`. */
export function resolveStoredValue(
  value: unknown,
  options: StorageItemReadOptions<unknown> | null | undefined,
): unknown {
  if (value === undefined) return options?.defaultValue;
  const validate = options?.validate;
  return validate && !validate(value) ? options?.defaultValue : value;
}

/** The parsed value under `key`, or `undefined` when it is missing, unparseable or unreadable. */
export function readStorageJson(kind: BrowserStorageKind, key: StorageKey): unknown {
  const storage = getBrowserStorage(kind);
  if (!storage || !getUsableStorageKey(key)) return undefined;
  try {
    const serialized = storage.getItem(key);
    return serialized === null ? undefined : parseStoredJson(serialized);
  } catch {
    return undefined;
  }
}

/** Writes `value` as JSON, or removes the key for `undefined`; `true` when storage now holds it. */
export function writeStorageJson(
  kind: BrowserStorageKind,
  key: StorageKey,
  value: unknown,
): boolean {
  const storage = getBrowserStorage(kind);
  if (!storage || !getUsableStorageKey(key)) return false;
  try {
    if (value === undefined) {
      storage.removeItem(key);
      return true;
    }
    // A function or symbol serializes to `undefined`, which setItem would store as "undefined".
    const serialized: string | undefined = JSON.stringify(value);
    if (serialized === undefined) return false;
    storage.setItem(key, serialized);
    return true;
  } catch {
    return false;
  }
}

/** The stored value while its expiry hasn't passed; an expired or malformed entry is removed. */
export function readStorageItemWithExpiry(
  kind: BrowserStorageKind,
  key: StorageKey,
): unknown {
  const storage = getBrowserStorage(kind);
  if (!storage || !getUsableStorageKey(key)) return undefined;
  try {
    const serialized = storage.getItem(key);
    if (serialized === null) return undefined;
    const stored = parseStoredJson(serialized);
    if (isStorageItemWithExpiry(stored) && Date.now() <= stored.expiry)
      return stored.value;
    storage.removeItem(key);
    return undefined;
  } catch {
    return undefined;
  }
}

// A non-finite expiry serializes as `null`, which reads back as malformed and gets deleted.
export function writeStorageItemWithExpiry(
  kind: BrowserStorageKind,
  key: StorageKey,
  value: unknown,
  expiryMillis: unknown,
): boolean {
  if (
    typeof expiryMillis !== "number" ||
    !Number.isFinite(expiryMillis) ||
    expiryMillis < 0
  )
    return false;
  if (value === undefined) return writeStorageJson(kind, key, undefined);
  const item: StorageItemWithExpiry<unknown> = {
    value,
    expiry: Date.now() + expiryMillis,
  };
  return writeStorageJson(kind, key, item);
}

/** `true` when `key` is present; `false` for a `null` key, outside a browser or when blocked. */
export function hasStorageItem(kind: BrowserStorageKind, key: StorageKey): boolean {
  const storage = getBrowserStorage(kind);
  if (!storage || !getUsableStorageKey(key)) return false;
  try {
    return storage.getItem(key) !== null;
  } catch {
    return false;
  }
}

/** Removes `key`; a `null` key, a server or blocked storage leaves nothing to do. */
export function removeStorageItem(kind: BrowserStorageKind, key: StorageKey): void {
  const storage = getBrowserStorage(kind);
  if (!storage || !getUsableStorageKey(key)) return;
  try {
    storage.removeItem(key);
  } catch {
    // Blocked storage leaves nothing to remove; the call stays a no-op.
  }
}

function isQuotaExceededError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    // Firefox before 2020 used its own name for the same error.
    (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED")
  );
}

/** Probes with a key no entry uses, so a caller's own data is never overwritten or removed. */
export function isBrowserStorageAvailable(kind: BrowserStorageKind): boolean {
  const storage = getBrowserStorage(kind);
  if (!storage) return false;
  try {
    let probeKey = "__app_utilities_storage_probe__";
    for (let attempt = 1; storage.getItem(probeKey) !== null; attempt++) {
      probeKey = `__app_utilities_storage_probe_${attempt}__`;
    }
    storage.setItem(probeKey, "1");
    storage.removeItem(probeKey);
    return true;
  } catch (error: unknown) {
    // MDN's rule: a full store still serves reads, but an empty one that rejects writes is unusable.
    return isQuotaExceededError(error) && storage.length > 0;
  }
}

// `key(i)` reaches every entry; `Object.keys` misses one named like a Storage member (`length`, `key`).
export function getBrowserStorageKeys(kind: BrowserStorageKind): string[] {
  const storage = getBrowserStorage(kind);
  if (!storage) return [];
  try {
    const keys: string[] = [];
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (key !== null) keys.push(key);
    }
    return keys;
  } catch {
    return [];
  }
}

/** UTF-16 estimate: two bytes per character of every key and value. */
export function getBrowserStorageSize(kind: BrowserStorageKind): number {
  const storage = getBrowserStorage(kind);
  if (!storage) return 0;
  try {
    let characterCount = 0;
    for (const key of getBrowserStorageKeys(kind)) {
      const value = storage.getItem(key);
      if (value !== null) characterCount += key.length + value.length;
    }
    return characterCount * 2;
  } catch {
    return 0;
  }
}
