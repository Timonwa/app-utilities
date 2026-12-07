import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import {
  clearLocalStorage,
  getLocalStorageKeys,
  setLocalStorageItem,
  setSessionStorageItem,
} from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("clearLocalStorage", () => {
  it("removes every localStorage key and leaves sessionStorage alone", () => {
    setLocalStorageItem("a", 1);
    setLocalStorageItem("b", 2);
    setSessionStorageItem("keep", 3);
    clearLocalStorage();
    expect(getLocalStorageKeys()).toEqual([]);
    expect(sessionStorage.getItem("keep")).toBe("3");
  });

  it("is a no-op on an already-empty store", () => {
    expect(() => clearLocalStorage()).not.toThrow();
  });

  it("does nothing, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => clearLocalStorage()).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("leaves a server's process-wide localStorage alone when there is no window", () => {
    const { local } = installServerStorage();
    local.setItem("other-request", "1");
    clearLocalStorage();
    expect(local.getItem("other-request")).toBe("1");
  });

  it("logs nothing when the browser refuses the clear", () => {
    vi.spyOn(localStorage, "clear").mockImplementation(() => {
      throw new DOMException("The operation is insecure.", "SecurityError");
    });
    const consoleError = vi.spyOn(console, "error");
    expect(() => clearLocalStorage()).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });
});
