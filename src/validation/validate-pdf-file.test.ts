import { describe, expect, it } from "vitest";
import { file, isolated } from "./_test-helpers.js";
import { validatePdfFile } from "./index.js";

describe("validatePdfFile", () => {
  it("accepts application/pdf", () => {
    expect(validatePdfFile(file("application/pdf"))).toEqual({ valid: true });
  });

  it("rejects any other type", () => {
    expect(validatePdfFile(file("application/msword")).valid).toBe(false);
    expect(validatePdfFile(file("image/png")).valid).toBe(false);
    expect(validatePdfFile(file("")).valid).toBe(false);
  });
});

describe("default copy", () => {
  // Was "Invalid file type: application/vnd.openxml…document. Allowed types: application/pdf".
  it("names the types as people know them", () => {
    expect(
      validatePdfFile(
        file("application/vnd.openxmlformats-officedocument.wordprocessingml.document"),
      ),
    ).toEqual({
      valid: false,
      message: `The selected file must be in ${isolated("PDF")} format, not ${isolated("Word")}`,
    });
    expect(validatePdfFile(file("")).message).toBe(
      `The selected file must be in ${isolated("PDF")} format`,
    );
    expect(validatePdfFile(null).message).toBe("Select a file");
  });

  it("passes typeLabels through", () => {
    expect(
      validatePdfFile(file("image/png"), {
        typeLabels: { "application/pdf": "PDF document" },
      }).message,
    ).toBe(
      `The selected file must be in ${isolated("PDF document")} format, not ${isolated("PNG")}`,
    );
  });
});

describe("messages and null input", () => {
  it("replaces the message", () => {
    expect(
      validatePdfFile(file("image/png"), { messages: { invalidType: "PDF only" } }),
    ).toEqual({ valid: false, message: "PDF only" });
  });

  it("reads a null file as invalid instead of throwing", () => {
    expect(validatePdfFile(null).valid).toBe(false);
    expect(validatePdfFile(file("application/pdf"), null as never).valid).toBe(true);
  });
});
