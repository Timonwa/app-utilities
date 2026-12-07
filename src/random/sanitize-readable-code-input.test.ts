import { describe, expect, it } from "vitest";
import {
  generateReadableCode,
  READABLE_CODE_REGEX,
  sanitizeReadableCodeInput,
} from "./index.js";

describe("sanitizeReadableCodeInput", () => {
  it("uppercases and inserts the dash after four characters", () => {
    expect(sanitizeReadableCodeInput("k3f79txm")).toBe("K3F7-9TXM");
  });

  it("leaves a partial entry unpadded while the user is typing", () => {
    expect(sanitizeReadableCodeInput("K3F7-9T")).toBe("K3F7-9T");
    expect(sanitizeReadableCodeInput("k3f")).toBe("K3F");
    expect(sanitizeReadableCodeInput("k3f7")).toBe("K3F7");
  });

  it("strips characters outside the readable alphabet", () => {
    expect(sanitizeReadableCodeInput("k3!f7 9t-xm")).toBe("K3F7-9TXM");
    expect(sanitizeReadableCodeInput("I1L0O")).toBe("");
  });

  it("caps at eight significant characters", () => {
    expect(sanitizeReadableCodeInput("K3F79TXMEXTRA")).toBe("K3F7-9TXM");
  });

  it("returns an empty string for empty input", () => {
    expect(sanitizeReadableCodeInput("")).toBe("");
  });

  it("produces output the code regex accepts once complete", () => {
    expect(sanitizeReadableCodeInput("k3f79txm")).toMatch(READABLE_CODE_REGEX);
  });
});

describe("null input", () => {
  it("reads null and undefined as empty instead of throwing", () => {
    expect(sanitizeReadableCodeInput(null)).toBe("");
    expect(sanitizeReadableCodeInput(undefined)).toBe("");
  });
});

describe("the generator's options", () => {
  // It assumed the default 8-character, groups-of-4 shape, so other codes couldn't be typed.
  it("shapes input like generateReadableCode with the same options", () => {
    const options = { length: 9, groupSize: 3, separator: "." };
    expect(sanitizeReadableCodeInput("k3f.79t.xmz", options)).toBe("K3F.79T.XMZ");
    expect(sanitizeReadableCodeInput("k3f79", options)).toBe("K3F.79");
    expect(sanitizeReadableCodeInput("k3f", options)).toBe("K3F");
    expect(sanitizeReadableCodeInput("k3f79txmzab", options)).toBe("K3F.79T.XMZ");
  });

  it("skips grouping when the generator would", () => {
    expect(sanitizeReadableCodeInput("k3f7-9txm", { groupSize: 0 })).toBe("K3F79TXM");
    expect(sanitizeReadableCodeInput("k3f7-9txm", { length: 4, groupSize: 4 })).toBe(
      "K3F7",
    );
  });

  it("round-trips any generated code with the same options", () => {
    for (const options of [
      {},
      { length: 12, groupSize: 4, separator: " " },
      { length: 5, groupSize: 2 },
    ]) {
      const code = generateReadableCode(options);
      expect(sanitizeReadableCodeInput(code.toLowerCase(), options)).toBe(code);
    }
  });
});
