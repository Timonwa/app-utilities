import { waitForMillis } from "./wait-for-millis.js";

export interface RetryWithBackoffOptions {
  attempts?: number;
  baseDelayMillis?: number;
  maxDelayMillis?: number;
  jitter?: boolean;
  shouldRetry?: (error: unknown, attempt: number) => boolean;
  getRetryDelayMillis?: (error: unknown, attempt: number) => number | undefined;
  maxRetryAfterMillis?: number;
  onRetry?: (error: unknown, attempt: number, delayMillis: number) => void;
  signal?: AbortSignal;
}

function getBackoffDelayMillis(
  attempt: number,
  {
    baseDelayMillis = 500,
    maxDelayMillis = 30_000,
    jitter = true,
  }: RetryWithBackoffOptions,
): number {
  const ceilingMillis = Math.min(
    Math.max(0, maxDelayMillis),
    Math.max(0, baseDelayMillis) * 2 ** (attempt - 1),
  );
  return jitter ? Math.random() * ceilingMillis : ceilingMillis;
}

/**
 * Runs a task, retrying failures with exponential backoff and full jitter until it succeeds,
 * `shouldRetry` returns false, or `attempts` (3) run out, then rethrows the last error. Waits
 * start under `baseDelayMillis` (500), double, and cap at `maxDelayMillis` (30000). A delay from
 * `getRetryDelayMillis` (a server's Retry-After) wins, but one above `maxRetryAfterMillis`
 * (60000) rethrows at once, since retrying sooner would only be refused again.
 *
 * @example await retryWithBackoff(() => fetch("https://example.com/report"), { attempts: 4, shouldRetry: isFetchNetworkError }) // Response, after up to 3 retries on network errors
 */
export async function retryWithBackoff<T>(
  task: (attempt: number) => Promise<T> | T,
  options?: RetryWithBackoffOptions | null,
): Promise<T> {
  const resolvedOptions = options ?? {};
  const {
    attempts = 3,
    shouldRetry,
    getRetryDelayMillis,
    maxRetryAfterMillis = 60_000,
    onRetry,
    signal,
  } = resolvedOptions;
  const maxAttempts = Number.isNaN(attempts) ? 1 : Math.max(1, Math.floor(attempts));

  for (let attempt = 1; ; attempt += 1) {
    if (signal?.aborted) throw signal.reason;
    try {
      return await task(attempt);
    } catch (error: unknown) {
      if (signal?.aborted) throw signal.reason;
      if (attempt >= maxAttempts || shouldRetry?.(error, attempt) === false) throw error;

      const hintedDelayMillis = getRetryDelayMillis?.(error, attempt);
      const isUsableHint =
        hintedDelayMillis !== undefined &&
        Number.isFinite(hintedDelayMillis) &&
        hintedDelayMillis >= 0;
      // Negated so a NaN cap refuses every hint rather than allowing any wait.
      if (isUsableHint && !(hintedDelayMillis <= maxRetryAfterMillis)) throw error;
      const delayMillis = isUsableHint
        ? hintedDelayMillis
        : getBackoffDelayMillis(attempt, resolvedOptions);
      onRetry?.(error, attempt, delayMillis);
      await waitForMillis(delayMillis, { signal });
    }
  }
}
