import { describe, expect, it } from "vitest";
import { file } from "./_test-helpers.js";
import { DEFAULT_FILE_SIZE_MESSAGES, validateFileSize } from "./index.js";

const MEGABYTE = 1024 * 1024;

describe("validateFileSize", () => {
  it("accepts a file under the limit", () => {
    expect(
      validateFileSize(file("image/png", 1024), { maxSizeBytes: 5 * MEGABYTE }),
    ).toEqual({ valid: true });
  });

  it("accepts a file exactly at the limit", () => {
    expect(
      validateFileSize(file("image/png", 5 * MEGABYTE), { maxSizeBytes: 5 * MEGABYTE }),
    ).toEqual({ valid: true });
  });

  // The limit was megabytes (`validateFileSize(file, 5)`) and the message "less than 5MB".
  it("takes the limit in bytes and says no larger than", () => {
    expect(
      validateFileSize(file("image/png", 5 * MEGABYTE + 1), {
        maxSizeBytes: 5 * MEGABYTE,
      }),
    ).toEqual({ valid: false, message: "The selected file must be no larger than 5 MB" });
    expect(validateFileSize(file("image/png", 101), { maxSizeBytes: 100 }).valid).toBe(
      false,
    );
    expect(
      validateFileSize(file("image/png", 60_000_000), { maxSizeBytes: 50_000_000 })
        .message,
    ).toBe("The selected file must be no larger than 47.7 MB");
  });

  // Was "File size must be no larger than 0 MB" for both.
  it("gives the limit in the unit it fits, without a trailing .0", () => {
    const tooLarge = (maxSizeBytes: number) =>
      validateFileSize(file("image/png", maxSizeBytes + 1), { maxSizeBytes }).message;
    expect(tooLarge(1000)).toBe("The selected file must be no larger than 1000 B");
    expect(tooLarge(40_000)).toBe("The selected file must be no larger than 39.1 KB");
    expect(tooLarge(1024)).toBe("The selected file must be no larger than 1 KB");
    expect(tooLarge(1.5 * MEGABYTE)).toBe(
      "The selected file must be no larger than 1.5 MB",
    );
    expect(tooLarge(2 * 1024 * MEGABYTE)).toBe(
      "The selected file must be no larger than 2 GB",
    );
    expect(tooLarge(0)).toBe("The selected file must be no larger than 0 B");
  });

  it("accepts an empty file", () => {
    expect(validateFileSize(file("image/png", 0), { maxSizeBytes: 1 })).toEqual({
      valid: true,
    });
  });
});

describe("zero, NaN and negative limits", () => {
  it("treats 0 as a real limit that only an empty file meets", () => {
    expect(validateFileSize(file("image/png", 0), { maxSizeBytes: 0 }).valid).toBe(true);
    expect(validateFileSize(file("image/png", 1), { maxSizeBytes: 0 }).valid).toBe(false);
  });

  // `size > NaN` is false, so a NaN limit used to let every file through.
  it("fails every file for a missing, NaN or negative limit, without printing NaN", () => {
    for (const options of [
      null,
      {},
      { maxSizeBytes: Number.NaN },
      { maxSizeBytes: -1 },
    ]) {
      expect(validateFileSize(file("image/png", 0), options as never)).toEqual({
        valid: false,
        message: "The selected file can't be accepted",
      });
    }
    expect(
      validateFileSize(file("image/png", 0), { maxSizeBytes: Number.NaN }).valid,
    ).toBe(false);
    expect(validateFileSize(file("image/png", 0), { maxSizeBytes: -1 }).valid).toBe(
      false,
    );
  });
});

describe("null input and messages", () => {
  it("reads a null file as empty instead of throwing", () => {
    expect(validateFileSize(null, { maxSizeBytes: 5 })).toEqual({ valid: true });
    expect(validateFileSize(undefined, { maxSizeBytes: 0 })).toEqual({ valid: true });
  });

  it("replaces the message with a function of both sizes in bytes", () => {
    expect(
      validateFileSize(file("image/png", 2048), {
        maxSizeBytes: 1024,
        messages: {
          tooLarge: ({ sizeBytes, maxSizeBytes }) => `${sizeBytes} > ${maxSizeBytes}`,
        },
      }).message,
    ).toBe("2048 > 1024");
    expect(typeof DEFAULT_FILE_SIZE_MESSAGES.tooLarge).toBe("function");
  });

  it("returns a fresh result object each time", () => {
    const first = validateFileSize(null, { maxSizeBytes: 1 });
    first.message = "changed";
    expect(validateFileSize(null, { maxSizeBytes: 1 })).toEqual({ valid: true });
  });
});
