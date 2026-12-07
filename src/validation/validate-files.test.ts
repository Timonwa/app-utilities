import { describe, expect, it } from "vitest";
import { file, isolated } from "./_test-helpers.js";
import {
  hasValidationErrors,
  validateFiles,
  validateFileType,
  validateImageFile,
} from "./index.js";

describe("file validators", () => {
  it("batch validation aggregates", () => {
    const results = validateFiles([file("image/png"), file("text/plain")], (f) =>
      validateFileType(f, { allowedTypes: ["image/png"] }),
    );
    expect(hasValidationErrors(results)).toBe(true);
    expect(results[0]?.valid).toBe(true);
  });

  it("returns one result per file, in order", () => {
    const results = validateFiles([file("image/png"), file("image/png")], (f) =>
      validateFileType(f, { allowedTypes: ["image/png"] }),
    );
    expect(results).toHaveLength(2);
    expect(hasValidationErrors(results)).toBe(false);
  });

  it("handles an empty list", () => {
    const results = validateFiles([], (f) =>
      validateFileType(f, { allowedTypes: ["image/png"] }),
    );
    expect(results).toEqual([]);
    expect(hasValidationErrors(results)).toBe(false);
  });
});

describe("null lists and validators passed directly", () => {
  it("reads a null or undefined list as empty instead of throwing", () => {
    expect(validateFiles(null, validateImageFile)).toEqual([]);
    expect(validateFiles(undefined, validateImageFile)).toEqual([]);
  });

  it("calls the validator with the file alone, so validateImageFile can be passed as is", () => {
    expect(
      validateFiles([file("image/png"), file("text/plain")], validateImageFile),
    ).toEqual([
      { valid: true },
      {
        valid: false,
        message: `The selected file must be in ${["JPG", "PNG", "WebP"].map(isolated).join(", ")} or ${isolated("GIF")} format, not ${isolated("plain text")}`,
      },
    ]);
  });
});
