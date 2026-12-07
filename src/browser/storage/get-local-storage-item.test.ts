import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import {
  getLocalStorageItem,
  hasLocalStorageItem,
  setLocalStorageItem,
} from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("typed round trips", () => {
  it("serializes and parses JSON", () => {
    setLocalStorageItem("user", { id: 1 });
    expect(getLocalStorageItem<{ id: number }>("user")).toEqual({ id: 1 });
    expect(hasLocalStorageItem("user")).toBe(true);
    expect(getLocalStorageItem("missing", "fallback")).toBe("fallback");
  });

  it("round-trips primitives, not just objects", () => {
    setLocalStorageItem("count", 42);
    setLocalStorageItem("enabled", false);
    expect(getLocalStorageItem<number>("count")).toBe(42);
    expect(getLocalStorageItem<boolean>("enabled")).toBe(false);
  });

  it("returns the default for corrupted JSON", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    localStorage.setItem("broken", "{not json");
    expect(getLocalStorageItem("broken", "fallback")).toBe("fallback");
  });

  it("returns undefined for a missing key with no default", () => {
    expect(getLocalStorageItem("missing")).toBeUndefined();
    expect(hasLocalStorageItem("missing")).toBe(false);
  });

  it("returns the default, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(getLocalStorageItem("theme", "light")).toBe("light");
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("ignores a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    local.setItem("theme", '"dark"');
    expect(getLocalStorageItem("theme")).toBeUndefined();
    expect(getLocalStorageItem("theme", "light")).toBe("light");
  });
});
