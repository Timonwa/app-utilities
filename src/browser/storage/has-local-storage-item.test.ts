import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import { hasLocalStorageItem, setLocalStorageItem } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("hasLocalStorageItem", () => {
  it("returns true for a stored key, even a falsy value", () => {
    setLocalStorageItem("zero", 0);
    expect(hasLocalStorageItem("zero")).toBe(true);
  });

  it("returns false for a missing key", () => {
    expect(hasLocalStorageItem("missing")).toBe(false);
  });

  it("returns false when storage is unusable", () => {
    installThrowingStorageMocks();
    expect(hasLocalStorageItem("k")).toBe(false);
  });

  it("ignores a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    local.setItem("theme", '"dark"');
    expect(hasLocalStorageItem("theme")).toBe(false);
  });
});

describe("hasLocalStorageItem with a missing key", () => {
  it('is false for null and undefined even when the text "null" is a key', () => {
    localStorage.setItem("null", "1");
    localStorage.setItem("undefined", "1");
    expect(hasLocalStorageItem(null)).toBe(false);
    expect(hasLocalStorageItem(undefined)).toBe(false);
  });
});
