import { describe, expect, it } from "vitest";
import { addMinutesToIsoDate } from "./index.js";

describe("addMinutesToIsoDate", () => {
  it("adds minutes and returns a full ISO string", () => {
    expect(addMinutesToIsoDate("2024-01-15T10:00:00.000Z", 30)).toBe(
      "2024-01-15T10:30:00.000Z",
    );
  });

  it("rolls over the hour boundary", () => {
    expect(addMinutesToIsoDate("2024-01-15T10:45:00.000Z", 30)).toBe(
      "2024-01-15T11:15:00.000Z",
    );
  });

  it("subtracts with a negative amount and is a no-op at zero", () => {
    expect(addMinutesToIsoDate("2024-01-15T10:30:00.000Z", -30)).toBe(
      "2024-01-15T10:00:00.000Z",
    );
    expect(addMinutesToIsoDate("2024-01-15T10:30:00.000Z", 0)).toBe(
      "2024-01-15T10:30:00.000Z",
    );
  });

  it("returns an empty string for null and non-ISO strings instead of throwing", () => {
    expect(addMinutesToIsoDate(undefined, 1)).toBe("");
    expect(addMinutesToIsoDate("Thu Jan 15 2024", 1)).toBe("");
  });

  it("adds elapsed minutes across a DST fall-back", () => {
    expect(addMinutesToIsoDate("2024-11-03T05:30:00.000Z", 60)).toBe(
      "2024-11-03T06:30:00.000Z",
    );
  });
});
