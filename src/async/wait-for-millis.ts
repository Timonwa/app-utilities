export interface WaitForMillisOptions {
  signal?: AbortSignal;
}

// setTimeout fires at once past 2^31 - 1 ms, so long waits are taken in steps.
const MAX_TIMER_MILLIS = 2_147_483_647;

/**
 * A promise that resolves after a number of milliseconds, or rejects with the signal's
 * reason if `signal` aborts first. Negative and `NaN` are 0 (still a tick later),
 * `Infinity` waits until aborted, and waits past setTimeout's ~24.8-day limit are honoured.
 *
 * @example await waitForMillis(500, { signal: controller.signal })
 */
export function waitForMillis(
  milliseconds: number,
  options: WaitForMillisOptions = {},
): Promise<void> {
  const { signal } = options;
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }

    let remainingMillis = milliseconds > 0 ? milliseconds : 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const handleAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    const scheduleNextStep = () => {
      const stepMillis = Math.min(remainingMillis, MAX_TIMER_MILLIS);
      remainingMillis -= stepMillis;
      timer = setTimeout(() => {
        if (remainingMillis > 0) return scheduleNextStep();
        signal?.removeEventListener("abort", handleAbort);
        resolve();
      }, stepMillis);
    };

    signal?.addEventListener("abort", handleAbort, { once: true });
    scheduleNextStep();
  });
}
