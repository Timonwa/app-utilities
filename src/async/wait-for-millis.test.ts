import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { waitForMillis } from "./index.js";

describe("waitForMillis", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("resolves after the wait, not before", async () => {
    let done = false;
    const waiting = waitForMillis(1000).then(() => {
      done = true;
    });
    await vi.advanceTimersByTimeAsync(999);
    expect(done).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await waiting;
    expect(done).toBe(true);
  });

  it("treats negative and NaN as zero but still yields", async () => {
    let done = false;
    const waiting = waitForMillis(Number.NaN).then(() => {
      done = true;
    });
    expect(done).toBe(false);
    await vi.advanceTimersByTimeAsync(0);
    await waiting;
    expect(done).toBe(true);
    await expect(
      Promise.all([waitForMillis(-5), vi.advanceTimersByTimeAsync(0)]),
    ).resolves.toBeDefined();
  });

  it("honours waits past setTimeout's 32-bit ceiling", async () => {
    let done = false;
    const thirtyDays = 30 * 86_400_000;
    const waiting = waitForMillis(thirtyDays).then(() => {
      done = true;
    });
    await vi.advanceTimersByTimeAsync(2_147_483_647);
    expect(done).toBe(false);
    await vi.advanceTimersByTimeAsync(thirtyDays - 2_147_483_647);
    await waiting;
    expect(done).toBe(true);
  });

  it("rejects with the signal's reason, before or during the wait", async () => {
    const before = new AbortController();
    before.abort(new Error("stop"));
    await expect(waitForMillis(1000, { signal: before.signal })).rejects.toThrow("stop");

    const during = new AbortController();
    const waiting = waitForMillis(1000, { signal: during.signal });
    during.abort(new Error("later"));
    await expect(waiting).rejects.toThrow("later");
  });
});

describe("waitForMillis with null options", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  // Threw "Cannot destructure property 'signal'" before the wait began.
  it("reads null options as none", async () => {
    const waiting = waitForMillis(1, null);
    await vi.advanceTimersByTimeAsync(1);
    await expect(waiting).resolves.toBeUndefined();
  });
});
