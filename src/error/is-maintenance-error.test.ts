import { describe, expect, it } from "vitest";
import { isMaintenanceError } from "./index.js";

describe("isMaintenanceError", () => {
  it("matches the structured code and the message substring", () => {
    expect(isMaintenanceError({ code: "PLATFORM_MAINTENANCE" })).toBe(true);
    expect(isMaintenanceError(new Error("Down for Scheduled Maintenance"))).toBe(true);
    expect(isMaintenanceError(new Error("boom"))).toBe(false);
  });

  it("takes the app's own contract as options", () => {
    expect(isMaintenanceError({ code: "MAINT" }, { code: "MAINT" })).toBe(true);
    expect(
      isMaintenanceError(new Error("back soon"), { messageIncludes: "back soon" }),
    ).toBe(true);
  });

  it("is false for primitives and null", () => {
    expect(isMaintenanceError("scheduled maintenance")).toBe(false);
    expect(isMaintenanceError(null)).toBe(false);
  });
});

describe("empty options and hostile values", () => {
  // `"".includes("")` is true, so every error with a message used to count as maintenance.
  it("skips the substring check for an empty or blank substring", () => {
    expect(isMaintenanceError(new Error("boom"), { messageIncludes: "" })).toBe(false);
    expect(isMaintenanceError(new Error("boom"), { messageIncludes: "  " })).toBe(false);
  });

  it("skips the code check for an empty code", () => {
    expect(isMaintenanceError({ code: "" }, { code: "" })).toBe(false);
  });

  it("never throws on a throwing getter or a revoked proxy", () => {
    const hostile = {
      get code(): unknown {
        throw new Error("getter exploded");
      },
    };
    const { proxy, revoke } = Proxy.revocable({}, {});
    revoke();
    expect(isMaintenanceError(hostile)).toBe(false);
    expect(isMaintenanceError(proxy)).toBe(false);
  });
});
