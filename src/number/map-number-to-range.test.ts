import { describe, expect, it } from "vitest";
import { type MapNumberToRangeOptions, mapNumberToRange } from "./index.js";

const PERCENT_OF_TEN = { fromMin: 0, fromMax: 10, toMin: 0, toMax: 100 };

describe("mapNumberToRange", () => {
  it("maps linearly between the two ranges", () => {
    expect(mapNumberToRange(5, PERCENT_OF_TEN)).toBe(50);
    expect(mapNumberToRange(0, PERCENT_OF_TEN)).toBe(0);
    expect(mapNumberToRange(10, PERCENT_OF_TEN)).toBe(100);
  });

  it("supports inverted target ranges", () => {
    expect(mapNumberToRange(2, { fromMin: 0, fromMax: 10, toMin: 100, toMax: 0 })).toBe(
      80,
    );
  });

  it("extrapolates values outside the source range", () => {
    expect(mapNumberToRange(15, PERCENT_OF_TEN)).toBe(150);
    expect(mapNumberToRange(-5, PERCENT_OF_TEN)).toBe(-50);
  });

  it("works with negative ranges", () => {
    expect(mapNumberToRange(-5, { fromMin: -10, fromMax: 0, toMin: 0, toMax: 1 })).toBe(
      0.5,
    );
  });

  // Dividing by a zero-width range gave Infinity, -Infinity or NaN depending on the value.
  it("returns NaN for an empty input range", () => {
    expect(
      mapNumberToRange(5, { fromMin: 3, fromMax: 3, toMin: 0, toMax: 100 }),
    ).toBeNaN();
    expect(
      mapNumberToRange(3, { fromMin: 3, fromMax: 3, toMin: 0, toMax: 100 }),
    ).toBeNaN();
  });

  it("maps onto an empty target range as its single value", () => {
    expect(mapNumberToRange(7, { fromMin: 0, fromMax: 10, toMin: 4, toMax: 4 })).toBe(4);
  });

  it("propagates NaN", () => {
    expect(mapNumberToRange(Number.NaN, PERCENT_OF_TEN)).toBeNaN();
  });
});

describe("mapNumberToRange missing input", () => {
  // Destructuring null options threw a TypeError.
  it("returns NaN for null options or a missing bound", () => {
    expect(mapNumberToRange(5, null)).toBeNaN();
    expect(mapNumberToRange(5, undefined)).toBeNaN();
    expect(
      mapNumberToRange(5, {
        fromMin: 0,
        fromMax: 10,
        toMin: 0,
      } as MapNumberToRangeOptions),
    ).toBeNaN();
  });

  it("returns NaN for a missing value", () => {
    expect(
      mapNumberToRange(null, { fromMin: 0, fromMax: 10, toMin: 0, toMax: 100 }),
    ).toBeNaN();
    expect(
      mapNumberToRange(undefined, { fromMin: 0, fromMax: 10, toMin: 0, toMax: 100 }),
    ).toBeNaN();
  });
});
