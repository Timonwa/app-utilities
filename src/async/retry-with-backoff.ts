import { waitForMillis } from "./wait-for-millis.js";

export interface RetryWithBackoffOptions {
  attempts?: number;
  baseDelayMs?: number;
  maxDelayMs?: number;
  jitter?: boolean;
  shouldRetry?: (error: unknown, attempt: number) => boolean;
  getRetryDelayMs?: (error: unknown, attempt: number) => number | undefined;
  onRetry?: (error: unknown, attempt: number, delayMs: number) => void;
  signal?: AbortSignal;
}

function getBackoffDelayMs(
  attempt: number,
  { baseDelayMs = 500, maxDelayMs = 30_000, jitter = true }: RetryWithBackoffOptions,
): number {
  const ceilingMs = Math.min(
    Math.max(0, maxDelayMs),
    Math.max(0, baseDelayMs) * 2 ** (attempt - 1),
  );
  return jitter ? Math.random() * ceilingMs : ceilingMs;
}

/**
 * Runs a task, retrying failures with exponential backoff and full jitter until it
 * succeeds, `shouldRetry` returns false, or `attempts` (3) run out — then rethrows the last
 * error. Waits start under `baseDelayMs` (500), double, and cap at `maxDelayMs` (30000);
 * `jitter: false` waits the full step. `getRetryDelayMs` lets a server's Retry-After win.
 *
 * @example await retryWithBackoff(() => sendEmail(message), { attempts: 4, shouldRetry: isFetchNetworkError })
 */
export async function retryWithBackoff<T>(
  task: (attempt: number) => Promise<T> | T,
  options: RetryWithBackoffOptions = {},
): Promise<T> {
  const { attempts = 3, shouldRetry, getRetryDelayMs, onRetry, signal } = options;
  const maxAttempts = Number.isNaN(attempts) ? 1 : Math.max(1, Math.floor(attempts));

  for (let attempt = 1; ; attempt += 1) {
    if (signal?.aborted) throw signal.reason;
    try {
      return await task(attempt);
    } catch (error: unknown) {
      if (signal?.aborted) throw signal.reason;
      if (attempt >= maxAttempts || shouldRetry?.(error, attempt) === false) throw error;

      const hintedDelayMs = getRetryDelayMs?.(error, attempt);
      const delayMs =
        hintedDelayMs !== undefined &&
        Number.isFinite(hintedDelayMs) &&
        hintedDelayMs >= 0
          ? hintedDelayMs
          : getBackoffDelayMs(attempt, options);
      onRetry?.(error, attempt, delayMs);
      await waitForMillis(delayMs, { signal });
    }
  }
}
