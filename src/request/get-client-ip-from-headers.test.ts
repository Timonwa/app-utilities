import { describe, expect, it } from "vitest";
import { getClientIpFromHeaders } from "./index.js";

const buildHeaders = (entries: Record<string, string>) => new Headers(entries);

describe("getClientIpFromHeaders", () => {
  it("reads from the right, so prepended entries cannot spoof it", () => {
    const forwarded = buildHeaders({ "x-forwarded-for": "6.6.6.6, 203.0.113.7" });
    expect(getClientIpFromHeaders(forwarded)).toBe("203.0.113.7");

    const twoProxies = buildHeaders({
      "x-forwarded-for": "6.6.6.6, 203.0.113.7, 10.0.0.2",
    });
    expect(getClientIpFromHeaders(twoProxies, { trustedProxyCount: 2 })).toBe(
      "203.0.113.7",
    );
  });

  it("returns null when there are fewer entries than trusted proxies", () => {
    expect(
      getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": "203.0.113.7" }), {
        trustedProxyCount: 2,
      }),
    ).toBeNull();
    expect(getClientIpFromHeaders(buildHeaders({}))).toBeNull();
  });

  it("reads a platform header when told to, ignoring X-Forwarded-For", () => {
    const sent = buildHeaders({
      "cf-connecting-ip": "198.51.100.4",
      "x-forwarded-for": "6.6.6.6",
    });
    expect(getClientIpFromHeaders(sent, { header: "CF-Connecting-IP" })).toBe(
      "198.51.100.4",
    );
  });

  it("strips ports, brackets and zone ids and lowercases IPv6", () => {
    expect(
      getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": "203.0.113.7:51234" })),
    ).toBe("203.0.113.7");
    expect(
      getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": "[2001:DB8::1]:443" })),
    ).toBe("2001:db8::1");
    expect(
      getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": "fe80::1%eth0" })),
    ).toBe("fe80::1");
    expect(
      getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": "::ffff:192.0.2.1" })),
    ).toBe("::ffff:192.0.2.1");
  });

  it("rejects values that are not IP addresses", () => {
    for (const value of [
      "unknown",
      "999.1.1.1",
      "01.2.3.4",
      "1.2.3",
      "<script>",
      "1::2::3",
    ]) {
      expect(
        getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": value })),
        value,
      ).toBeNull();
    }
  });

  it("accepts Node's plain header object, arrays included", () => {
    expect(getClientIpFromHeaders({ "x-forwarded-for": "6.6.6.6, 203.0.113.7" })).toBe(
      "203.0.113.7",
    );
    expect(
      getClientIpFromHeaders({ "x-forwarded-for": ["6.6.6.6", "203.0.113.7"] }),
    ).toBe("203.0.113.7");
    expect(getClientIpFromHeaders(JSON.parse('{"__proto__": "1.2.3.4"}'))).toBeNull();
  });

  it("returns null for a nonsensical proxy count or missing headers", () => {
    const forwarded = buildHeaders({ "x-forwarded-for": "203.0.113.7" });
    expect(getClientIpFromHeaders(forwarded, { trustedProxyCount: 0 })).toBeNull();
    expect(getClientIpFromHeaders(forwarded, { trustedProxyCount: 1.5 })).toBeNull();
    expect(getClientIpFromHeaders(null as never)).toBeNull();
  });
});
