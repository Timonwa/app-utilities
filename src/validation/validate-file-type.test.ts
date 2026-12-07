import { describe, expect, it } from "vitest";
import { file, isolated } from "./_test-helpers.js";
import {
  DEFAULT_FILE_TYPE_LABELS,
  DEFAULT_FILE_TYPE_MESSAGES,
  validateFileType,
} from "./index.js";

const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

describe("validateFileType", () => {
  it("accepts a listed MIME type", () => {
    expect(validateFileType(file("image/png"), { allowedTypes: ["image/png"] })).toEqual({
      valid: true,
    });
  });

  it("rejects an unlisted type and names the allowed ones as people know them", () => {
    expect(
      validateFileType(file("image/gif"), { allowedTypes: ["image/png", "image/jpeg"] }),
    ).toEqual({
      valid: false,
      message: `The selected file must be in ${isolated("PNG")} or ${isolated("JPG")} format, not ${isolated("GIF")}`,
    });
  });

  it("rejects everything when the allowed list is empty", () => {
    expect(validateFileType(file("image/png"), { allowedTypes: [] })).toEqual({
      valid: false,
      message: "The selected file type is not allowed",
    });
  });

  it("matches exactly, not by prefix", () => {
    expect(validateFileType(file("image/png"), { allowedTypes: ["image"] }).valid).toBe(
      false,
    );
  });
});

describe("type labels", () => {
  // Was "Invalid file type: application/vnd.openxml…document. Allowed types: application/pdf".
  it("replaces raw MIME types with the names people know", () => {
    expect(
      validateFileType(file(DOCX), { allowedTypes: ["application/pdf"] }).message,
    ).toBe(
      `The selected file must be in ${isolated("PDF")} format, not ${isolated("Word")}`,
    );
    expect(DEFAULT_FILE_TYPE_LABELS["video/quicktime"]).toBe("MOV");
    expect(DEFAULT_FILE_TYPE_LABELS["text/plain"]).toBe("plain text");
  });

  it("lists each label once when several types share it", () => {
    expect(
      validateFileType(file("image/png"), {
        allowedTypes: ["application/msword", DOCX, "application/pdf"],
      }).message,
    ).toBe(
      `The selected file must be in ${isolated("Word")} or ${isolated("PDF")} format, not ${isolated("PNG")}`,
    );
  });

  it("falls back to the MIME type for an unknown one", () => {
    expect(
      validateFileType(file("application/x-foo"), { allowedTypes: ["model/gltf+json"] })
        .message,
    ).toBe(
      `The selected file must be in ${isolated("model/gltf+json")} format, not ${isolated("application/x-foo")}`,
    );
  });

  it("takes typeLabels over the defaults, ignoring blank ones", () => {
    expect(
      validateFileType(file("image/png"), {
        allowedTypes: ["model/gltf+json", "application/pdf"],
        typeLabels: {
          "model/gltf+json": "glTF",
          "application/pdf": "",
          "image/png": "Image",
        },
      }).message,
    ).toBe(
      `The selected file must be in ${isolated("glTF")} or ${isolated("PDF")} format, not ${isolated("Image")}`,
    );
  });

  it("never reads a label from the prototype", () => {
    expect(
      validateFileType(file("constructor"), { allowedTypes: ["__proto__"] }).message,
    ).toBe(
      `The selected file must be in ${isolated("__proto__")} format, not ${isolated("constructor")}`,
    );
  });

  it("isolates a right-to-left label so it can't reorder the sentence", () => {
    expect(
      validateFileType(file("image/png"), {
        allowedTypes: ["application/pdf"],
        typeLabels: { "application/pdf": "ملف PDF" },
      }).message,
    ).toBe(
      `The selected file must be in \u2068ملف PDF\u2069 format, not ${isolated("PNG")}`,
    );
  });

  it("leaves out the received type when it is empty or reads as an allowed one", () => {
    expect(
      validateFileType(file(""), { allowedTypes: ["application/pdf"] }).message,
    ).toBe(`The selected file must be in ${isolated("PDF")} format`);
    expect(
      validateFileType(file("image/jpg"), {
        allowedTypes: ["image/jpeg"],
        typeLabels: { "image/jpg": "JPG" },
      }).message,
    ).toBe(`The selected file must be in ${isolated("JPG")} format`);
  });
});

describe("null input and messages", () => {
  // Was "Invalid file type: . Allowed types: image/png".
  it("asks for a file when there is none, and reads a null list as empty", () => {
    expect(validateFileType(null, { allowedTypes: ["image/png"] })).toEqual({
      valid: false,
      message: "Select a file",
    });
    expect(validateFileType(undefined, null as never).message).toBe("Select a file");
    expect(
      validateFileType(file("image/png"), { allowedTypes: null as never }).valid,
    ).toBe(false);
  });

  it("replaces the missing-file message", () => {
    expect(
      validateFileType(null, {
        allowedTypes: ["image/png"],
        messages: { required: "Choisissez un fichier" },
      }).message,
    ).toBe("Choisissez un fichier");
  });

  it("passes the raw types and their labels to a message function", () => {
    expect(
      validateFileType(file("image/gif"), {
        allowedTypes: ["image/png", "image/apng"],
        messages: {
          invalidType: ({ fileType, fileTypeLabel, allowedTypes, allowedTypeLabels }) =>
            `${fileType}|${fileTypeLabel}|${allowedTypes.join()}|${allowedTypeLabels.join()}`,
        },
      }).message,
    ).toBe("image/gif|GIF|image/png,image/apng|PNG,image/apng");
    expect(DEFAULT_FILE_TYPE_MESSAGES.required).toBe("Select a file");
    expect(typeof DEFAULT_FILE_TYPE_MESSAGES.invalidType).toBe("function");
  });
});
