import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from "vitest";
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

describe("getSessionStorageItem", () => {
  it("parses stored JSON back into its value", () => {
    setSessionStorageItem("tempData", { step: 1 });
    expect(getSessionStorageItem<{ step: number }>("tempData")).toEqual({ step: 1 });
  });

  it("returns the default for a missing key, undefined without one", () => {
    expect(getSessionStorageItem("missing", { defaultValue: "fallback" })).toBe(
      "fallback",
    );
    expect(getSessionStorageItem("missing")).toBeUndefined();
  });

  it("returns the default for corrupted JSON without logging the stored value", () => {
    const consoleError = vi.spyOn(console, "error");
    sessionStorage.setItem("broken", "{secret-token");
    expect(getSessionStorageItem("broken", { defaultValue: "fallback" })).toBe(
      "fallback",
    );
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("round-trips primitives", () => {
    setSessionStorageItem("n", 7);
    expect(getSessionStorageItem<number>("n")).toBe(7);
  });

  it("gives a Date back as its ISO string, since only JSON survives storage", () => {
    setSessionStorageItem("seen-at", new Date(Date.UTC(2024, 0, 15)));
    expect(getSessionStorageItem("seen-at")).toBe("2024-01-15T00:00:00.000Z");
  });

  it("is typed T with a default and T | undefined without", () => {
    expectTypeOf(
      getSessionStorageItem<number>("checkout-step", { defaultValue: 1 }),
    ).toEqualTypeOf<number>();
    expectTypeOf(getSessionStorageItem<number>("checkout-step")).toEqualTypeOf<
      number | undefined
    >();
  });

  it("returns the default, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error");
    expect(getSessionStorageItem("checkout-step", { defaultValue: 1 })).toBe(1);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("ignores a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    session.setItem("checkout-step", "3");
    expect(getSessionStorageItem("checkout-step")).toBeUndefined();
    expect(getSessionStorageItem("checkout-step", { defaultValue: 1 })).toBe(1);
  });
});

describe("getSessionStorageItem options", () => {
  type Theme = "light" | "dark";
  const isTheme = (value: unknown): value is Theme =>
    value === "light" || value === "dark";

  it("returns a stored value that passes validate", () => {
    setSessionStorageItem("theme", "dark");
    expect(getSessionStorageItem("theme", { validate: isTheme })).toBe("dark");
  });

  it("reads a value that fails validate as missing, and leaves it stored", () => {
    setSessionStorageItem("theme", "purple");
    expect(getSessionStorageItem("theme", { validate: isTheme })).toBeUndefined();
    expect(
      getSessionStorageItem("theme", { validate: isTheme, defaultValue: "light" }),
    ).toBe("light");
    expect(sessionStorage.getItem("theme")).toBe('"purple"');
  });

  it("reads a stored null as missing when validate rejects it", () => {
    setSessionStorageItem("theme", null);
    expect(
      getSessionStorageItem("theme", { validate: isTheme, defaultValue: "light" }),
    ).toBe("light");
  });

  it("reads null options as none", () => {
    setSessionStorageItem("theme", "dark");
    expect(getSessionStorageItem("theme", null)).toBe("dark");
    expect(getSessionStorageItem("missing", null)).toBeUndefined();
  });

  it('reads a null or undefined key as missing instead of the key "null"', () => {
    sessionStorage.setItem("null", '"stored under the text null"');
    sessionStorage.setItem("undefined", '"stored under the text undefined"');
    expect(getSessionStorageItem(null)).toBeUndefined();
    expect(getSessionStorageItem(undefined, { defaultValue: "light" })).toBe("light");
  });

  it("is typed from the default, the guard or an explicit type", () => {
    expectTypeOf(
      getSessionStorageItem("theme", { defaultValue: "light" }),
    ).toEqualTypeOf<string>();
    expectTypeOf(getSessionStorageItem("theme", { validate: isTheme })).toEqualTypeOf<
      Theme | undefined
    >();
    expectTypeOf(
      getSessionStorageItem<Theme>("theme", { validate: isTheme, defaultValue: "light" }),
    ).toEqualTypeOf<Theme>();
    expectTypeOf(getSessionStorageItem("theme")).toEqualTypeOf<unknown>();
    // @ts-expect-error a default outside the explicit type is refused
    getSessionStorageItem<Theme>("theme", { defaultValue: "purple" });
  });
});
