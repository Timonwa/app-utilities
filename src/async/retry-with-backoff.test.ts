import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { retryWithBackoff } from "./index.js";

const createTaskFailingTimes = (failureCount: number) => {
  let callCount = 0;
  return vi.fn(async () => {
    callCount += 1;
    if (callCount <= failureCount) throw new Error(`fail ${callCount}`);
    return "ok";
  });
};

// Starts the retry, then runs every pending wait on the fake clock.
async function runWithFakeTimers<T>(promise: Promise<T>): Promise<T> {
  const settled = promise.then(
    (value) => ({ value }),
    (error: unknown) => ({ error }),
  );
  await vi.runAllTimersAsync();
  const outcome = await settled;
  if ("error" in outcome) throw outcome.error;
  return outcome.value;
}

describe("retryWithBackoff", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0.5);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("returns once a retry succeeds", async () => {
    const task = createTaskFailingTimes(2);
    await expect(runWithFakeTimers(retryWithBackoff(task))).resolves.toBe("ok");
    expect(task).toHaveBeenCalledTimes(3);
  });

  it("rethrows the last error when attempts run out", async () => {
    const task = createTaskFailingTimes(5);
    await expect(
      runWithFakeTimers(retryWithBackoff(task, { attempts: 2 })),
    ).rejects.toThrow("fail 2");
    expect(task).toHaveBeenCalledTimes(2);
  });

  it("backs off exponentially up to the cap", async () => {
    const delays: number[] = [];
    await runWithFakeTimers(
      retryWithBackoff(createTaskFailingTimes(4), {
        attempts: 5,
        baseDelayMillis: 100,
        maxDelayMillis: 400,
        jitter: false,
        onRetry: (_error, _attempt, delayMillis) => delays.push(delayMillis),
      }),
    );
    expect(delays).toEqual([100, 200, 400, 400]);
  });

  it("waits a random share of each step with jitter", async () => {
    const delays: number[] = [];
    await runWithFakeTimers(
      retryWithBackoff(createTaskFailingTimes(2), {
        attempts: 3,
        baseDelayMillis: 100,
        onRetry: (_error, _attempt, delayMillis) => delays.push(delayMillis),
      }),
    );
    expect(delays).toEqual([50, 100]);
  });

  it("stops when shouldRetry says no", async () => {
    const task = createTaskFailingTimes(5);
    await expect(
      runWithFakeTimers(
        retryWithBackoff(task, { attempts: 5, shouldRetry: () => false }),
      ),
    ).rejects.toThrow("fail 1");
    expect(task).toHaveBeenCalledTimes(1);
  });

  it("lets a finite server-given delay win, and ignores an unusable one", async () => {
    const delays: number[] = [];
    const record = (_error: unknown, _attempt: number, delayMillis: number) =>
      delays.push(delayMillis);
    await runWithFakeTimers(
      retryWithBackoff(createTaskFailingTimes(1), {
        baseDelayMillis: 1000,
        getRetryDelayMillis: () => 3000,
        onRetry: record,
      }),
    );
    await runWithFakeTimers(
      retryWithBackoff(createTaskFailingTimes(1), {
        baseDelayMillis: 1000,
        jitter: false,
        getRetryDelayMillis: () => Number.POSITIVE_INFINITY,
        onRetry: record,
      }),
    );
    expect(delays).toEqual([3000, 1000]);
  });

  it("passes the attempt number and runs at least once for odd attempt counts", async () => {
    const attemptsSeen: number[] = [];
    await runWithFakeTimers(
      retryWithBackoff(async (attempt) => attemptsSeen.push(attempt), {
        attempts: Number.NaN,
      }),
    );
    await runWithFakeTimers(
      retryWithBackoff(async (attempt) => attemptsSeen.push(attempt), { attempts: -3 }),
    );
    expect(attemptsSeen).toEqual([1, 1]);
  });

  it("stops retrying when the signal aborts", async () => {
    const controller = new AbortController();
    const task = vi.fn(async () => {
      controller.abort(new Error("cancelled"));
      throw new Error("fail");
    });
    await expect(
      runWithFakeTimers(
        retryWithBackoff(task, { attempts: 5, signal: controller.signal }),
      ),
    ).rejects.toThrow("cancelled");
    expect(task).toHaveBeenCalledTimes(1);
  });
});

describe("maxRetryAfterMillis", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  // An hour-long Retry-After used to hold the caller for an hour inside one request.
  it("rethrows at once when the server asks for more than the default 60 seconds", async () => {
    const task = createTaskFailingTimes(1);
    await expect(
      runWithFakeTimers(retryWithBackoff(task, { getRetryDelayMillis: () => 3_600_000 })),
    ).rejects.toThrow("fail 1");
    expect(task).toHaveBeenCalledTimes(1);
  });

  it("waits a hint at the cap, and honours a raised or lowered cap", async () => {
    const delays: number[] = [];
    const onRetry = (_error: unknown, _attempt: number, delayMillis: number) =>
      delays.push(delayMillis);
    await runWithFakeTimers(
      retryWithBackoff(createTaskFailingTimes(1), {
        getRetryDelayMillis: () => 60_000,
        onRetry,
      }),
    );
    await runWithFakeTimers(
      retryWithBackoff(createTaskFailingTimes(1), {
        getRetryDelayMillis: () => 3_600_000,
        maxRetryAfterMillis: Number.POSITIVE_INFINITY,
        onRetry,
      }),
    );
    expect(delays).toEqual([60_000, 3_600_000]);
    await expect(
      runWithFakeTimers(
        retryWithBackoff(createTaskFailingTimes(1), {
          getRetryDelayMillis: () => 2000,
          maxRetryAfterMillis: 1000,
        }),
      ),
    ).rejects.toThrow("fail 1");
  });

  it("refuses every hint under a NaN cap but still backs off without one", async () => {
    await expect(
      runWithFakeTimers(
        retryWithBackoff(createTaskFailingTimes(1), {
          getRetryDelayMillis: () => 0,
          maxRetryAfterMillis: Number.NaN,
        }),
      ),
    ).rejects.toThrow("fail 1");
    await expect(
      runWithFakeTimers(
        retryWithBackoff(createTaskFailingTimes(1), {
          jitter: false,
          maxRetryAfterMillis: Number.NaN,
        }),
      ),
    ).resolves.toBe("ok");
  });

  it("reads null options as the defaults", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    await expect(
      runWithFakeTimers(retryWithBackoff(createTaskFailingTimes(1), null as never)),
    ).resolves.toBe("ok");
  });
});
