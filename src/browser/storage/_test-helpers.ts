import { vi } from "vitest";

// A Map-backed Storage stand-in — enough surface for these helpers, no DOM dependency.
// Proxied so stored keys surface as own enumerable props, as on a real Storage.
function createStorageMock(): Storage {
  const map = new Map<string, string>();
  const api = {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (k: string) => map.get(k) ?? null,
    key: (i: number) => [...map.keys()][i] ?? null,
    removeItem: (k: string) => void map.delete(k),
    setItem: (k: string, v: string) => void map.set(k, String(v)),
  };
  return new Proxy(api, {
    get: (target, prop) =>
      prop in target ? target[prop as keyof typeof target] : map.get(prop as string),
    // Like a browser, a key named like a Storage member (`length`) is not an own property.
    ownKeys: () => [...map.keys()].filter((k) => !(k in api)),
    getOwnPropertyDescriptor: (_target, prop) =>
      map.has(prop as string) && !(prop in api)
        ? { enumerable: true, configurable: true, value: map.get(prop as string) }
        : undefined,
  }) as Storage;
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
