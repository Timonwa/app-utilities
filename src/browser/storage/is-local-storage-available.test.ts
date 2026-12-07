import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
  makeStorageFull,
} from "./_test-helpers.js";
import { isLocalStorageAvailable } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("isLocalStorageAvailable", () => {
  it("reports available with a working store", () => {
    expect(isLocalStorageAvailable()).toBe(true);
  });

  it("cleans up its probe key", () => {
    isLocalStorageAvailable();
    expect(localStorage.length).toBe(0);
  });

  it("reports unavailable when touching storage throws", () => {
    installThrowingStorageMocks();
    expect(isLocalStorageAvailable()).toBe(false);
  });

  it("reports unavailable, and writes no probe, on a server with a process-wide localStorage", () => {
    const { local } = installServerStorage();
    const setItem = vi.spyOn(local, "setItem");
    expect(isLocalStorageAvailable()).toBe(false);
    expect(setItem).not.toHaveBeenCalled();
  });

  it("reports available when the store is full but holds data, as MDN advises", () => {
    localStorage.setItem("existing", "1");
    makeStorageFull(localStorage);
    expect(isLocalStorageAvailable()).toBe(true);
  });

  it("reports unavailable when an empty store rejects every write", () => {
    makeStorageFull(localStorage);
    expect(isLocalStorageAvailable()).toBe(false);
  });

  it.each(["__storage_test__", "__app_utilities_storage_probe__"])(
    "never overwrites or removes a stored key named %s",
    (key) => {
      localStorage.setItem(key, "kept");
      expect(isLocalStorageAvailable()).toBe(true);
      expect(localStorage.getItem(key)).toBe("kept");
      expect(localStorage.length).toBe(1);
    },
  );
});
