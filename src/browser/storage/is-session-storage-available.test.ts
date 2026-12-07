import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
  makeStorageFull,
} from "./_test-helpers.js";
import { isSessionStorageAvailable } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("isSessionStorageAvailable", () => {
  it("returns true when sessionStorage accepts writes", () => {
    expect(isSessionStorageAvailable()).toBe(true);
  });

  it("cleans up its probe key", () => {
    isSessionStorageAvailable();
    expect(sessionStorage.length).toBe(0);
  });

  it("returns false when sessionStorage throws", () => {
    installThrowingStorageMocks();
    expect(isSessionStorageAvailable()).toBe(false);
  });

  it("returns false, and writes no probe, on a server with a process-wide sessionStorage", () => {
    const { session } = installServerStorage();
    const setItem = vi.spyOn(session, "setItem");
    expect(isSessionStorageAvailable()).toBe(false);
    expect(setItem).not.toHaveBeenCalled();
  });

  it("reports available when the store is full but holds data, as MDN advises", () => {
    sessionStorage.setItem("existing", "1");
    makeStorageFull(sessionStorage);
    expect(isSessionStorageAvailable()).toBe(true);
  });

  it("reports unavailable when an empty store rejects every write", () => {
    makeStorageFull(sessionStorage);
    expect(isSessionStorageAvailable()).toBe(false);
  });

  it.each(["__storage_test__", "__app_utilities_storage_probe__"])(
    "never overwrites or removes a stored key named %s",
    (key) => {
      sessionStorage.setItem(key, "kept");
      expect(isSessionStorageAvailable()).toBe(true);
      expect(sessionStorage.getItem(key)).toBe("kept");
      expect(sessionStorage.length).toBe(1);
    },
  );
});
