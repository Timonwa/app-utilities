import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import {
  hasLocalStorageItem,
  removeLocalStorageItem,
  setLocalStorageItem,
} from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("removeLocalStorageItem", () => {
  it("removes a stored key", () => {
    setLocalStorageItem("user", { id: 1 });
    removeLocalStorageItem("user");
    expect(hasLocalStorageItem("user")).toBe(false);
  });

  it("is a no-op for a missing key", () => {
    expect(() => removeLocalStorageItem("missing")).not.toThrow();
  });

  it("does nothing, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => removeLocalStorageItem("k")).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("leaves a server's process-wide localStorage alone when there is no window", () => {
    const { local } = installServerStorage();
    local.setItem("theme", '"dark"');
    removeLocalStorageItem("theme");
    expect(local.getItem("theme")).toBe('"dark"');
  });

  it("logs nothing when the browser refuses the removal", () => {
    vi.spyOn(localStorage, "removeItem").mockImplementation(() => {
      throw new DOMException("The operation is insecure.", "SecurityError");
    });
    const consoleError = vi.spyOn(console, "error");
    expect(() => removeLocalStorageItem("k")).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });
});

describe("removeLocalStorageItem with a missing key", () => {
  it('leaves the key named "null" alone', () => {
    localStorage.setItem("null", "1");
    removeLocalStorageItem(null);
    removeLocalStorageItem(undefined);
    expect(localStorage.getItem("null")).toBe("1");
  });
});
