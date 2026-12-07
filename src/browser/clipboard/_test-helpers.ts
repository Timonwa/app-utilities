import { vi } from "vitest";

/** Installs a fake `navigator.clipboard`; returns the spies. Undo with `vi.unstubAllGlobals()`. */
export function installClipboardMock(overrides?: {
  writeText?: (text: string) => Promise<void>;
  readText?: () => Promise<string>;
}) {
  const writeText = vi.fn(overrides?.writeText ?? (() => Promise.resolve()));
  const readText = vi.fn(overrides?.readText ?? (() => Promise.resolve("")));
  vi.stubGlobal("navigator", { clipboard: { writeText, readText } });
  return { writeText, readText };
}

/** A browser without the async clipboard API (or no browser at all). */
export function installBareNavigator(value: unknown): void {
  vi.stubGlobal("navigator", value);
}
