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

| Option                | Type                                                                        | Description                                                                       |
| --------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `attempts`            | `number` (optional)                                                         | Total runs, the first included; floored to at least 1. Defaults to 3.             |
| `baseDelayMillis`     | `number` (optional)                                                         | Ceiling of the first wait, doubled on each retry. Defaults to 500.                |
| `maxDelayMillis`      | `number` (optional)                                                         | Cap on the backoff ceiling; hinted delays aren't capped by it. Defaults to 30000. |
| `jitter`              | `boolean` (optional)                                                        | Waits a random time below the ceiling rather than the ceiling. Defaults to true.  |
| `shouldRetry`         | `(error: unknown, attempt: number) => boolean` (optional)                   | Return false to rethrow at once; `attempt` is the 1-based run that failed.        |
| `getRetryDelayMillis` | `(error: unknown, attempt: number) => number \| undefined` (optional)       | Replaces backoff, as for Retry-After; a negative or non-finite value is ignored.  |
| `maxRetryAfterMillis` | `number` (optional)                                                         | A hinted delay above this rethrows at once instead of waiting. Defaults to 60000. |
| `onRetry`             | `(error: unknown, attempt: number, delayMillis: number) => void` (optional) | Runs before each wait with the failed attempt and the chosen delay.               |
| `signal`              | `AbortSignal` (optional)                                                    | Aborting rejects with its reason between runs or mid-wait, not during a run.      |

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

| Option   | Type                     | Description                                                     |
| -------- | ------------------------ | --------------------------------------------------------------- |
| `signal` | `AbortSignal` (optional) | Aborting clears the timer and rejects with the signal's reason. |

Example:

```ts
await waitForMillis(500, { signal: AbortSignal.timeout(1000) }); // undefined, 500 ms later
```
