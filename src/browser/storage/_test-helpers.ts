import { vi } from "vitest";

// A Map-backed Storage stand-in — enough surface for these helpers, no DOM dependency.
class MemoryStorage implements Storage {
  [name: string]: unknown;
  readonly #entries = new Map<string, string>();

  get length(): number {
    return this.#entries.size;
  }

  // Arrow fields, so `this` stays the instance when called through the proxy below.
  clear = (): void => this.#entries.clear();
  getItem = (key: string): string | null => this.#entries.get(key) ?? null;
  key = (index: number): string | null => [...this.#entries.keys()][index] ?? null;
  removeItem = (key: string): void => void this.#entries.delete(key);
  setItem = (key: string, value: string): void =>
    void this.#entries.set(key, String(value));
}

// Proxied so stored keys surface as own enumerable props, as on a real Storage.
function createStorageMock(): Storage {
  // Like a browser, a key named like a Storage member (`length`) is not an own property.
  const isStoredKey = (target: MemoryStorage, prop: string | symbol): prop is string =>
    typeof prop === "string" && !(prop in target) && target.getItem(prop) !== null;

  return new Proxy(new MemoryStorage(), {
    get: (target, prop) =>
      isStoredKey(target, prop) ? target.getItem(prop) : Reflect.get(target, prop),
    ownKeys: (target) =>
      Array.from({ length: target.length }, (_, index) => target.key(index)).filter(
        (key): key is string => key !== null && isStoredKey(target, key),
      ),
    getOwnPropertyDescriptor: (target, prop) =>
      isStoredKey(target, prop)
        ? { enumerable: true, configurable: true, value: target.getItem(prop) }
        : undefined,
  });
}

/** A browser: `window` with working storages, also reachable as globals. Undo with `vi.unstubAllGlobals()`. */
export function installStorageMocks(): void {
  const local = createStorageMock();
  const session = createStorageMock();
  vi.stubGlobal("localStorage", local);
  vi.stubGlobal("sessionStorage", session);
  vi.stubGlobal("window", { localStorage: local, sessionStorage: session });
}

// Simulates a locked-down browser (Safari with storage blocked, a sandboxed iframe) where touching storage throws.
export function installThrowingStorageMocks(): void {
  const deny = (): never => {
    throw new Error("Storage disabled");
  };
  const throwingStorage = new Proxy({}, { get: deny });
  vi.stubGlobal("localStorage", throwingStorage);
  vi.stubGlobal("sessionStorage", throwingStorage);
  vi.stubGlobal("window", {
    get localStorage() {
      return deny();
    },
    get sessionStorage() {
      return deny();
    },
  });
}

// Node 25+ on a server: working process-wide storage globals, but no `window`.
export function installServerStorage(): { local: Storage; session: Storage } {
  const local = createStorageMock();
  const session = createStorageMock();
  vi.stubGlobal("localStorage", local);
  vi.stubGlobal("sessionStorage", session);
  vi.stubGlobal("window", undefined);
  return { local, session };
}

// A browser's full store: every write throws the QuotaExceededError DOMException, reads still work.
export function makeStorageFull(storage: Storage): void {
  vi.spyOn(storage, "setItem").mockImplementation(() => {
    throw new DOMException("The quota has been exceeded.", "QuotaExceededError");
  });
}
