import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import { getLocalStorageKeys, setLocalStorageItem } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getLocalStorageKeys", () => {
  it("lists every stored key", () => {
    setLocalStorageItem("user", 1);
    setLocalStorageItem("settings", 2);
    expect(getLocalStorageKeys().sort()).toEqual(["settings", "user"]);
  });

  it("returns an empty array when nothing is stored", () => {
    expect(getLocalStorageKeys()).toEqual([]);
  });

  it("returns an empty array when storage is unusable", () => {
    installThrowingStorageMocks();
    expect(getLocalStorageKeys()).toEqual([]);
  });

  it("ignores a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    local.setItem("other-request", "1");
    expect(getLocalStorageKeys()).toEqual([]);
  });
});

describe("getLocalStorageKeys with member-named keys", () => {
  it("includes keys named like a Storage member, which Object.keys misses", () => {
    localStorage.setItem("length", "1");
    localStorage.setItem("key", "2");
    expect(getLocalStorageKeys().sort()).toEqual(["key", "length"]);
  });
});
