import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import { hasSessionStorageItem, setSessionStorageItem } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("hasSessionStorageItem", () => {
  it("returns true for a stored key", () => {
    setSessionStorageItem("tempData", { step: 1 });
    expect(hasSessionStorageItem("tempData")).toBe(true);
  });

  it("returns false for a missing key", () => {
    expect(hasSessionStorageItem("missing")).toBe(false);
  });

  it("returns false when storage is unusable", () => {
    installThrowingStorageMocks();
    expect(hasSessionStorageItem("k")).toBe(false);
  });

  it("ignores a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    session.setItem("checkout-step", "2");
    expect(hasSessionStorageItem("checkout-step")).toBe(false);
  });
});

describe("hasSessionStorageItem with a missing key", () => {
  it('is false for null and undefined even when the text "null" is a key', () => {
    sessionStorage.setItem("null", "1");
    sessionStorage.setItem("undefined", "1");
    expect(hasSessionStorageItem(null)).toBe(false);
    expect(hasSessionStorageItem(undefined)).toBe(false);
  });
});
