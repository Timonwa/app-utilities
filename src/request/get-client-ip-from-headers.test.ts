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

  // Naming X-Forwarded-For as `header` used to return its leftmost, client-written entry.
  it("reads a named X-Forwarded-For from the right, in any case", () => {
    const spoofed = buildHeaders({ "x-forwarded-for": "6.6.6.6, 1.2.3.4" });
    for (const header of ["X-Forwarded-For", "x-forwarded-for", " X-FORWARDED-FOR "]) {
      expect(getClientIpFromHeaders(spoofed, { header }), header).toBe("1.2.3.4");
    }
    expect(
      getClientIpFromHeaders(
        buildHeaders({ "x-forwarded-for": "6.6.6.6, 1.2.3.4, 10.0.0.2" }),
        {
          header: "X-Forwarded-For",
          trustedProxyCount: 2,
        },
      ),
    ).toBe("1.2.3.4");
    expect(
      getClientIpFromHeaders(
        { "x-forwarded-for": ["6.6.6.6", "1.2.3.4"] },
        {
          header: "X-Forwarded-For",
        },
      ),
    ).toBe("1.2.3.4");
  });

  it("reads a comma-separated list in any named header from the right", () => {
    const listed = buildHeaders({ "x-real-ip": "6.6.6.6, 198.51.100.4" });
    expect(getClientIpFromHeaders(listed, { header: "X-Real-IP" })).toBe("198.51.100.4");
    expect(
      getClientIpFromHeaders(listed, { header: "X-Real-IP", trustedProxyCount: 0 }),
    ).toBeNull();
  });

  it("returns null for a named header that is missing or empty", () => {
    expect(
      getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": "1.2.3.4" }), {
        header: "cf-connecting-ip",
      }),
    ).toBeNull();
  });

  it("reads null options as the defaults", () => {
    const forwarded = buildHeaders({ "x-forwarded-for": "6.6.6.6, 203.0.113.7" });
    expect(getClientIpFromHeaders(forwarded, null)).toBe("203.0.113.7");
    expect(getClientIpFromHeaders(forwarded, { header: "" })).toBe("203.0.113.7");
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
  });

  it("canonicalizes IPv6, so one client always gives one key", () => {
    expect(
      getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": "2001:0DB8:0000::0001" })),
    ).toBe("2001:db8::1");
    expect(
      getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": "2001:db8:0:0:0:0:0:1" })),
    ).toBe("2001:db8::1");
  });

  it("unmaps an IPv4-mapped IPv6 address to its IPv4 form", () => {
    for (const value of [
      "::ffff:192.0.2.1",
      "::FFFF:c000:0201",
      "[::ffff:192.0.2.1]:443",
    ]) {
      expect(
        getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": value })),
        value,
      ).toBe("192.0.2.1");
    }
  });

  it("rejects values that are not IP addresses", () => {
    for (const value of [
      "unknown",
      "999.1.1.1",
      "01.2.3.4",
      "1.2.3",
      "<script>",
      "1::2::3",
      "cafe:face",
      "a:b",
      "1:2:3:4:5:6:7:8:9:10:11:12",
      "::1]x[::2",
      "::1/path",
      "1:2:3:4:5:6:7:8:9",
    ]) {
      expect(
        getClientIpFromHeaders(buildHeaders({ "x-forwarded-for": value })),
        value,
      ).toBeNull();
    }
  });

  it("stays linear on a 200 000-character header", () => {
    for (const value of [`${"1".repeat(200_000)}:x`, `${"a:".repeat(100_000)}g`]) {
      expect(getClientIpFromHeaders({ "x-forwarded-for": value })).toBeNull();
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
