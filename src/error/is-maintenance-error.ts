import { readErrorProp } from "./_shared.js";

export interface IsMaintenanceErrorOptions {
  /** Defaults to `"PLATFORM_MAINTENANCE"`; `""` turns the code check off. */
  code?: string;
  /** Matched in any case; defaults to `"scheduled maintenance"`; blank turns it off. */
  messageIncludes?: string;
}

/**
 * Whether an error means the platform is deliberately down, so an error boundary can show the
 * maintenance page: its `code` equals `code` ("PLATFORM_MAINTENANCE"), or its message contains
 * `messageIncludes` ("scheduled maintenance", any case) where a framework keeps messages. An
 * empty `code` or `messageIncludes` turns that check off, and it never throws.
 *
 * @example isMaintenanceError({ code: "PLATFORM_MAINTENANCE" }) // true
 */
export function isMaintenanceError(
  error: unknown,
  options: IsMaintenanceErrorOptions = {},
): boolean {
  const { code = "PLATFORM_MAINTENANCE", messageIncludes = "scheduled maintenance" } =
    options ?? {};
  try {
    if (code !== "" && readErrorProp(error, "code") === code) return true;
    const message = readErrorProp(error, "message");
    // `"".includes("")` is true, so an empty substring would match every message.
    return (
      messageIncludes.trim() !== "" &&
      typeof message === "string" &&
      message.toLowerCase().includes(messageIncludes.toLowerCase())
    );
  } catch {
    return false;
  }
}
