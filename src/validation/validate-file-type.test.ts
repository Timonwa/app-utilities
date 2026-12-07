import { describe, expect, it } from "vitest";
import { file } from "./_test-helpers.js";
import { DEFAULT_FILE_TYPE_MESSAGES, validateFileType } from "./index.js";

describe("validateFileType", () => {
  it("accepts a listed MIME type", () => {
    expect(validateFileType(file("image/png"), { allowedTypes: ["image/png"] })).toEqual({
      valid: true,
    });
  });

  it("rejects an unlisted type and names the allowed list", () => {
    expect(
      validateFileType(file("image/gif"), { allowedTypes: ["image/png", "image/jpeg"] }),
    ).toEqual({
      valid: false,
      message: "Invalid file type: image/gif. Allowed types: image/png, image/jpeg",
    });
  });

  it("rejects everything when the allowed list is empty", () => {
    expect(validateFileType(file("image/png"), { allowedTypes: [] }).valid).toBe(false);
  });

  it("matches exactly, not by prefix", () => {
    expect(validateFileType(file("image/png"), { allowedTypes: ["image"] }).valid).toBe(
      false,
    );
  });
});

describe("null input and messages", () => {
  it("reads a null file as an empty type and a null list as empty, instead of throwing", () => {
    expect(validateFileType(null, { allowedTypes: ["image/png"] })).toEqual({
      valid: false,
      message: "Invalid file type: . Allowed types: image/png",
    });
    expect(
      validateFileType(file("image/png"), { allowedTypes: null as never }).valid,
    ).toBe(false);
  });

  it("replaces the message with a function of the file type and the allowed list", () => {
    expect(
      validateFileType(file("image/gif"), {
        allowedTypes: ["image/png"],
        messages: {
          invalidType: ({ fileType, allowedTypes }) =>
            `${fileType} ∉ ${allowedTypes.length}`,
        },
      }).message,
    ).toBe("image/gif ∉ 1");
    expect(typeof DEFAULT_FILE_TYPE_MESSAGES.invalidType).toBe("function");
  });
});
