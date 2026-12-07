export type FetchHeaders = { get(name: string): string | null };
export type NodeHeaders = Readonly<
  Record<string, string | readonly string[] | undefined>
>;
export type HeadersLike = FetchHeaders | NodeHeaders;

export interface GetClientIpFromHeadersOptions {
  trustedProxyCount?: number;
  header?: string;
}

const IPV4_PATTERN =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
const IPV6_PATTERN = /^[0-9a-f:]{2,39}(:\d{1,3}(\.\d{1,3}){3})?$/i;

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
  const isIpv6 = IPV6_PATTERN.test(ip) && ip.includes(":") && ip.split("::").length <= 2;
  return isIpv6 ? ip.toLowerCase() : null;
}

/**
 * The client's IP from request headers, read so a client cannot spoof it: anyone can
 * prepend fake X-Forwarded-For entries, so it counts from the right past your
 * `trustedProxyCount` proxies (1). Too few entries or a non-IP value is `null`. Behind a
 * platform that sets its own client-IP header, pass that header's name as `header`.
 *
 * @example getClientIpFromHeaders(request.headers, { trustedProxyCount: 2 }) // "203.0.113.7"
 */
export function getClientIpFromHeaders(
  headers: HeadersLike,
  options: GetClientIpFromHeadersOptions = {},
): string | null {
  if (!headers) return null;

  if (options.header) {
    const value = readHeader(headers, options.header.toLowerCase());
    return value ? normalizeIpAddress(value.split(",")[0] ?? "") : null;
  }

  const trustedProxyCount = options.trustedProxyCount ?? 1;
  if (!Number.isInteger(trustedProxyCount) || trustedProxyCount < 1) return null;
  const hops = (readHeader(headers, "x-forwarded-for") ?? "")
    .split(",")
    .map((hop) => hop.trim())
    .filter(Boolean);
  const clientHop = hops[hops.length - trustedProxyCount];
  return clientHop ? normalizeIpAddress(clientHop) : null;
}
