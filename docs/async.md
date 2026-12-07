# `async`

[← All modules](README.md)

Wait for a delay and retry failing work with exponential backoff, both cancellable with an `AbortSignal`. Import from `@timonwa/app-utilities`.

A typical use:

```ts
const data = await retryWithBackoff(() => fetchReport(id), {
  attempts: 4,
  shouldRetry: isFetchNetworkError,
});
await waitForMillis(500, { signal: controller.signal }); // rejects if aborted
```

## Functions

[`retryWithBackoff`](#retrywithbackoff) · [`waitForMillis`](#waitformillis)

### `retryWithBackoff`

Runs a task, retrying failures with exponential backoff and full jitter until it succeeds, `shouldRetry` returns false, or `attempts` (3) run out, then rethrows the last error. Waits start under `baseDelayMillis` (500), double, and cap at `maxDelayMillis` (30000). A delay from `getRetryDelayMillis` (a server's Retry-After) wins, but one above `maxRetryAfterMillis` (60000) rethrows at once, since retrying sooner would only be refused again.

```ts
retryWithBackoff<T>(task: (attempt: number) => Promise<T> | T, options?: RetryWithBackoffOptions | null): Promise<T>
```

Its options, `RetryWithBackoffOptions`:

| Option                | Type                                                                        |
| --------------------- | --------------------------------------------------------------------------- |
| `attempts`            | `number` (optional)                                                         |
| `baseDelayMillis`     | `number` (optional)                                                         |
| `maxDelayMillis`      | `number` (optional)                                                         |
| `jitter`              | `boolean` (optional)                                                        |
| `shouldRetry`         | `(error: unknown, attempt: number) => boolean` (optional)                   |
| `getRetryDelayMillis` | `(error: unknown, attempt: number) => number \| undefined` (optional)       |
| `maxRetryAfterMillis` | `number` (optional)                                                         |
| `onRetry`             | `(error: unknown, attempt: number, delayMillis: number) => void` (optional) |
| `signal`              | `AbortSignal` (optional)                                                    |

Example:

```ts
await retryWithBackoff(() => fetch("https://example.com/report"), {
  attempts: 4,
  shouldRetry: isFetchNetworkError,
}); // Response, after up to 3 retries on network errors
```

### `waitForMillis`

A promise that resolves after a number of milliseconds, or rejects with the signal's reason if `signal` aborts first. Negative and `NaN` are 0 (still a tick later), `Infinity` waits until aborted, and waits past setTimeout's ~24.8-day limit are honoured. `null` options are none.

```ts
waitForMillis(milliseconds: number, options?: WaitForMillisOptions | null): Promise<void>
```

Its options, `WaitForMillisOptions`:

| Option   | Type                     |
| -------- | ------------------------ |
| `signal` | `AbortSignal` (optional) |

Example:

```ts
await waitForMillis(500, { signal: AbortSignal.timeout(1000) }); // undefined, 500 ms later
```
