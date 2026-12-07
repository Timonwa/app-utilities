import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import { isLocalStorageAvailable } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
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
});
