import { describe, expect, it, vi } from "vitest";
import { MILLIS, SECONDS } from "./_test-helpers.js";
import {
  createSerializedFirestoreTimestampNow,
  isValidFirestoreTimestampInput,
} from "./index.js";

describe("createSerializedFirestoreTimestampNow", () => {
  it("returns a shape the parser reads", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(MILLIS));
    expect(isValidFirestoreTimestampInput(createSerializedFirestoreTimestampNow())).toBe(
      true,
    );
    vi.useRealTimers();
  });

  it("snapshots the frozen clock exactly", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(MILLIS + 500));
    try {
      expect(createSerializedFirestoreTimestampNow()).toEqual({
        seconds: SECONDS,
        nanoseconds: 500_000_000,
      });
    } finally {
      vi.useRealTimers();
    }
  });
});
