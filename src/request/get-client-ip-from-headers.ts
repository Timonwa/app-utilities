export interface FetchHeaders {
  /** A header by case-insensitive name, or `null` when unset, like fetch's `Headers`. */
  get(name: string): string | null;
}
export type NodeHeaders = Readonly<
  Record<string, string | readonly string[] | undefined>
>;
export type HeadersLike = FetchHeaders | NodeHeaders;

export interface GetClientIpFromHeadersOptions {
  /** How many proxies you run; the client is that many entries from the right.
   *  Defaults to 1; a value that isn't a whole number of at least 1 gives `null`. */
  trustedProxyCount?: number;
  /** A single-value header your platform sets, such as "cf-connecting-ip".
   *  Defaults to "x-forwarded-for", read from the right past your proxies. */
  header?: string;
}

const IPV4_PATTERN =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
const IPV6_CHARACTERS = /^[0-9a-f:.]+$/i;
const IPV4_MAPPED_PATTERN = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/;

const isFetchHeaders = (headers: HeadersLike): headers is FetchHeaders =>
  "get" in headers && typeof headers.get === "function";

function readHeader(headers: HeadersLike, name: string): string | undefined {
  if (isFetchHeaders(headers)) return headers.get(name) ?? undefined;
  // Object.hasOwn so a header named "__proto__" or "constructor" reads as absent.
  if (!Object.hasOwn(headers, name)) return undefined;
  const value = headers[name];
  return typeof value === "string" ? value : value?.join(",");
}

function normalizeIpAddress(candidate: string): string | null {
  let ip = candidate.trim().replace(/^"|"$/g, "");
  const bracketed = /^\[([^\]]+)\](?::\d+)?$/.exec(ip);
  if (bracketed?.[1]) ip = bracketed[1];
  else if (/^[\d.]+:\d+$/.test(ip)) ip = ip.slice(0, ip.lastIndexOf(":"));
  ip = ip.split("%")[0] ?? "";

  if (IPV4_PATTERN.test(ip)) return ip;
  if (!ip.includes(":") || !IPV6_CHARACTERS.test(ip)) return null;
  return canonicalizeIpv6Address(ip);
}

// The URL parser is a full IPv6 grammar and yields the canonical compressed lowercase form.
function canonicalizeIpv6Address(ip: string): string | null {
  let address: string;
  try {
    address = new URL(`http://[${ip}]`).hostname.slice(1, -1);
  } catch {
    return null;
  }
  const mapped = IPV4_MAPPED_PATTERN.exec(address);
  if (!mapped?.[1] || !mapped[2]) return address;
  // An IPv4-mapped address is that IPv4 client, so both forms give one rate-limit key.
  const high = Number.parseInt(mapped[1], 16);
  const low = Number.parseInt(mapped[2], 16);
  return [high >> 8, high & 255, low >> 8, low & 255].join(".");
}

// Anyone can prepend entries, so the client is the one your trusted proxies appended, from the right.
function readForwardedHop(value: string, trustedProxyCount: number): string | null {
  if (!Number.isInteger(trustedProxyCount) || trustedProxyCount < 1) return null;
  const hops = value
    .split(",")
    .map((hop) => hop.trim())
    .filter(Boolean);
  const clientHop = hops[hops.length - trustedProxyCount];
  return clientHop ? normalizeIpAddress(clientHop) : null;
}

/**
 * The client's IP from request headers, read so a client cannot spoof it: anyone can prepend
 * fake X-Forwarded-For entries, so it counts from the right past your `trustedProxyCount` proxies
 * (1). `header` is for a single-value header your platform sets (`cf-connecting-ip`, `x-real-ip`);
 * a comma-separated list there, or `x-forwarded-for` itself, is read from the right the same way.
 * Too few entries or a non-IP value is `null`; IPv6 comes back canonical, IPv4-mapped as IPv4.
 *
 * @example getClientIpFromHeaders(new Headers({ "x-forwarded-for": "203.0.113.7, 198.51.100.1" }), { trustedProxyCount: 2 }) // "203.0.113.7"
 */
export function getClientIpFromHeaders(
  headers: HeadersLike | null | undefined,
  options?: GetClientIpFromHeadersOptions | null,
): string | null {
  if (!headers) return null;

  const { header, trustedProxyCount = 1 } = options ?? {};
  // Trimmed so " X-Forwarded-For " can't slip past the right-to-left read.
  const name =
    String(header ?? "")
      .trim()
      .toLowerCase() || "x-forwarded-for";
  const value = readHeader(headers, name) ?? "";
  if (name !== "x-forwarded-for" && !value.includes(",")) {
    return value ? normalizeIpAddress(value) : null;
  }
  return readForwardedHop(value, trustedProxyCount);
}
