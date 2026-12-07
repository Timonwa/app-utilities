import { describe, expect, it } from "vitest";
import { file, isolated } from "./_test-helpers.js";
import {
  DEFAULT_VIDEO_FILE_MESSAGES,
  validateFileSize,
  validateVideoFile,
} from "./index.js";

describe("file validators", () => {
  it("size limits and video options", () => {
    expect(
      validateFileSize(file("image/png", 6 * 1024 * 1024), {
        maxSizeBytes: 5 * 1024 * 1024,
      }).valid,
    ).toBe(false);
    expect(validateVideoFile(file("video/mp4")).valid).toBe(true);
    expect(
      validateVideoFile(file("video/mp4", 60_000_000), { maxSizeBytes: 50_000_000 })
        .valid,
    ).toBe(false);
  });

  it("skips the size check when no limit is set", () => {
    expect(validateVideoFile(file("video/mp4", 900_000_000)).valid).toBe(true);
  });

  it("rejects the type before looking at the size", () => {
    const result = validateVideoFile(file("image/png", 1), { maxSizeBytes: 50 });
    expect(result.valid).toBe(false);
    expect(result.message).not.toContain("size");
  });

  // `maxSizeBytes && …` read 0 as no limit; NaN let every size through.
  it("treats 0 as a real limit and fails closed on NaN", () => {
    expect(validateVideoFile(file("video/mp4", 1), { maxSizeBytes: 0 }).valid).toBe(
      false,
    );
    expect(validateVideoFile(file("video/mp4", 0), { maxSizeBytes: 0 }).valid).toBe(true);
    expect(
      validateVideoFile(file("video/mp4", 1), { maxSizeBytes: Number.NaN }).valid,
    ).toBe(false);
  });
});

describe("type labels", () => {
  it("names the default video types as people know them", () => {
    expect(validateVideoFile(file("image/png")).message).toBe(
      `The selected file must be in ${["MP4", "WebM", "Ogg"].map(isolated).join(", ")} or ${isolated("MOV")} format, not ${isolated("PNG")}`,
    );
  });

  it("passes typeLabels through", () => {
    expect(
      validateVideoFile(file("image/png"), {
        allowedTypes: ["video/mp4"],
        typeLabels: { "video/mp4": "MPEG-4" },
      }).message,
    ).toBe(
      `The selected file must be in ${isolated("MPEG-4")} format, not ${isolated("PNG")}`,
    );
  });
});

describe("messages and null input", () => {
  it("replaces the type and size messages, passing the sizes in bytes", () => {
    const messages = {
      invalidType: "Choose a video",
      tooLarge: ({
        sizeBytes,
        maxSizeBytes,
      }: {
        sizeBytes: number;
        maxSizeBytes: number;
      }) => `${sizeBytes} > ${maxSizeBytes}`,
    };
    expect(validateVideoFile(file("image/png"), { messages }).message).toBe(
      "Choose a video",
    );
    expect(
      validateVideoFile(file("video/mp4", 60), { maxSizeBytes: 50, messages }).message,
    ).toBe("60 > 50");
  });

  // Was "File size (57.2MB) exceeds maximum allowed size (47.7MB)".
  it("uses the validateFileSize message", () => {
    expect(
      validateVideoFile(file("video/mp4", 60_000_000), { maxSizeBytes: 50_000_000 })
        .message,
    ).toBe("The selected file must be no larger than 47.7 MB");
    expect(
      validateVideoFile(file("video/mp4", 2000), { maxSizeBytes: 1000 }).message,
    ).toBe("The selected file must be no larger than 1000 B");
    expect(
      validateVideoFile(file("video/mp4", 1), { maxSizeBytes: Number.NaN }).message,
    ).toBe("The selected file can't be accepted");
    expect(DEFAULT_VIDEO_FILE_MESSAGES.invalidType).toBeTypeOf("function");
  });

  it("reads a null file as invalid and null options as the defaults, instead of throwing", () => {
    expect(validateVideoFile(null)).toEqual({ valid: false, message: "Select a file" });
    expect(validateVideoFile(file("video/mp4"), null as never).valid).toBe(true);
  });
});
