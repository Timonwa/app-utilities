# `request`

[← All modules](README.md)

Read the client's IP address from request headers without trusting the parts a client can set. Import from `@timonwa/app-utilities`.

A typical use:

```ts
const ip = getClientIpFromHeaders(request.headers, { trustedProxyCount: 1 }); // read from the right, not spoofable
```

## Functions

[`getClientIpFromHeaders`](#getclientipfromheaders)

### `getClientIpFromHeaders`

The client's IP from request headers, read so a client cannot spoof it: anyone can prepend fake X-Forwarded-For entries, so it counts from the right past your `trustedProxyCount` proxies (1). `header` is for a single-value header your platform sets (`cf-connecting-ip`, `x-real-ip`); a comma-separated list there, or `x-forwarded-for` itself, is read from the right the same way. Too few entries or a non-IP value is `null`; IPv6 comes back canonical, IPv4-mapped as IPv4.

```ts
getClientIpFromHeaders(headers: HeadersLike | null | undefined, options?: GetClientIpFromHeadersOptions | null): string | null
```

Its options, `GetClientIpFromHeadersOptions`:

| Option              | Type                | Description                                                                                                                                            |
| ------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `trustedProxyCount` | `number` (optional) | How many proxies you run; the client is that many entries from the right. Defaults to 1; a value that isn't a whole number of at least 1 gives `null`. |
| `header`            | `string` (optional) | A single-value header your platform sets, such as "cf-connecting-ip". Defaults to "x-forwarded-for", read from the right past your proxies.            |

Example:

```ts
getClientIpFromHeaders(new Headers({ "x-forwarded-for": "203.0.113.7, 198.51.100.1" }), {
  trustedProxyCount: 2,
}); // "203.0.113.7"
```

## Types

### `FetchHeaders`

| Property | Type                               | Description                                                                      |
| -------- | ---------------------------------- | -------------------------------------------------------------------------------- |
| `get`    | `(name: string) => string \| null` | A header by case-insensitive name, or `null` when unset, like fetch's `Headers`. |

### `HeadersLike`

```ts
type HeadersLike = FetchHeaders | NodeHeaders;
```

### `NodeHeaders`

```ts
type NodeHeaders = Readonly<Record<string, string | readonly string[] | undefined>>;
```
