import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
  makeStorageFull,
} from "./_test-helpers.js";
import { getSessionStorageItem, setSessionStorageItem } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("setSessionStorageItem", () => {
  it("JSON-serializes into sessionStorage, not localStorage", () => {
    expect(setSessionStorageItem("temp", { step: 1 })).toBe(true);
    expect(sessionStorage.getItem("temp")).toBe('{"step":1}');
    expect(localStorage.getItem("temp")).toBeNull();
  });

  it("round-trips through getSessionStorageItem", () => {
    setSessionStorageItem("flag", false);
    expect(getSessionStorageItem<boolean>("flag")).toBe(false);
  });

  it("returns false, silently, when storage is full", () => {
    sessionStorage.setItem("existing", "1");
    makeStorageFull(sessionStorage);
    const consoleError = vi.spyOn(console, "error");
    expect(setSessionStorageItem("checkout-step", 2)).toBe(false);
    expect(consoleError).not.toHaveBeenCalled();
    expect(sessionStorage.getItem("checkout-step")).toBeNull();
  });

  it("removes the key for undefined instead of storing the text undefined", () => {
    setSessionStorageItem("checkout-step", 2);
    expect(setSessionStorageItem("checkout-step", undefined)).toBe(true);
    expect(sessionStorage.getItem("checkout-step")).toBeNull();
    expect(getSessionStorageItem("checkout-step", { defaultValue: 1 })).toBe(1);
  });

  it("returns false and writes nothing for a value JSON can't serialize", () => {
    expect(setSessionStorageItem("id", Symbol("id"))).toBe(false);
    expect(sessionStorage.length).toBe(0);
  });

  it("returns false, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error");
    expect(setSessionStorageItem("k", "v")).toBe(false);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("writes nothing to a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    expect(setSessionStorageItem("checkout-step", 2)).toBe(false);
    expect(session.length).toBe(0);
  });

  it("does not touch Node's real process-wide sessionStorage when there is no window", () => {
    vi.unstubAllGlobals();
    vi.stubGlobal("window", undefined);
    setSessionStorageItem("ssr-leak-probe", 1);
    expect(globalThis.sessionStorage?.getItem("ssr-leak-probe") ?? null).toBeNull();
  });
});

describe("setSessionStorageItem with a missing key", () => {
  it('writes nothing for a null or undefined key instead of storing under "null"', () => {
    expect(setSessionStorageItem(null, "dark")).toBe(false);
    expect(setSessionStorageItem(undefined, "dark")).toBe(false);
    expect(sessionStorage.length).toBe(0);
  });
});
