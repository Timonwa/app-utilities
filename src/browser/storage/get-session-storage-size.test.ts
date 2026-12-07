import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import { getSessionStorageSize, setSessionStorageItem } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getSessionStorageSize", () => {
  it("estimates UTF-16 bytes as twice the key+value character count", () => {
    sessionStorage.setItem("ab", "cdef");
    expect(getSessionStorageSize()).toBe((2 + 4) * 2);
  });

  it("counts the stored JSON, quotes included", () => {
    setSessionStorageItem("k", "ab");
    // Stored as the 4-char JSON string "ab" under the 1-char key.
    expect(getSessionStorageSize()).toBe(2 * (1 + 4));
  });

  it("returns zero for an empty store", () => {
    expect(getSessionStorageSize()).toBe(0);
  });

  it("returns zero when storage is unusable", () => {
    installThrowingStorageMocks();
    expect(getSessionStorageSize()).toBe(0);
  });

  it("ignores a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    session.setItem("ab", "cdef");
    expect(getSessionStorageSize()).toBe(0);
  });

  it("counts an entry whose value is empty, key included", () => {
    sessionStorage.setItem("flag", "");
    expect(getSessionStorageSize()).toBe((4 + 0) * 2);
  });
});

describe("getSessionStorageSize docs", () => {
  it("matches the documented example", () => {
    setSessionStorageItem("checkout-step", 2);
    expect(getSessionStorageSize()).toBe(28);
  });
});
