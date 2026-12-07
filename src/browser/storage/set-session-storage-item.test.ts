import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import { getSessionStorageItem, setSessionStorageItem } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("setSessionStorageItem", () => {
  it("JSON-serializes into sessionStorage, not localStorage", () => {
    setSessionStorageItem("temp", { step: 1 });
    expect(sessionStorage.getItem("temp")).toBe('{"step":1}');
    expect(localStorage.getItem("temp")).toBeNull();
  });

  it("round-trips through getSessionStorageItem", () => {
    setSessionStorageItem("flag", false);
    expect(getSessionStorageItem<boolean>("flag")).toBe(false);
  });

  it("does nothing, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => setSessionStorageItem("k", "v")).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("writes nothing to a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    setSessionStorageItem("checkout-step", 2);
    expect(session.length).toBe(0);
  });

  it("does not touch Node's real process-wide sessionStorage when there is no window", () => {
    vi.unstubAllGlobals();
    vi.stubGlobal("window", undefined);
    setSessionStorageItem("ssr-leak-probe", 1);
    expect(globalThis.sessionStorage?.getItem("ssr-leak-probe") ?? null).toBeNull();
  });
});
