import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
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
});
