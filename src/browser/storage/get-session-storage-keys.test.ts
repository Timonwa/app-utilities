import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { installServerStorage, installStorageMocks } from "./_test-helpers.js";
import {
  getLocalStorageKeys,
  getSessionStorageKeys,
  setSessionStorageItem,
} from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getSessionStorageKeys", () => {
  it("lists exactly the stored keys", () => {
    setSessionStorageItem("step", 1);
    setSessionStorageItem("draft", "x");
    expect(getSessionStorageKeys().sort()).toEqual(["draft", "step"]);
  });

  it("returns an empty array when nothing is stored", () => {
    expect(getSessionStorageKeys()).toEqual([]);
  });

  it("the two storages are independent", () => {
    setSessionStorageItem("only-session", 1);
    expect(getLocalStorageKeys()).toEqual([]);
  });

  it("ignores a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    session.setItem("other-request", "1");
    expect(getSessionStorageKeys()).toEqual([]);
  });
});
