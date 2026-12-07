import { describe, expect, it } from "vitest";
import { getFormDataString } from "./index.js";

function buildFormData(entries: [string, string | File][]): FormData {
  const data = new FormData();
  for (const [key, value] of entries) data.append(key, value);
  return data;
}

describe("getFormDataString", () => {
  it("returns the trimmed text value", () => {
    expect(getFormDataString(buildFormData([["email", "  ada@x.com "]]), "email")).toBe(
      "ada@x.com",
    );
  });

  it("reads missing, blank and whitespace-only fields as absent", () => {
    const data = buildFormData([
      ["blank", ""],
      ["spaces", "   "],
    ]);
    expect(getFormDataString(data, "missing")).toBeUndefined();
    expect(getFormDataString(data, "blank")).toBeUndefined();
    expect(getFormDataString(data, "spaces")).toBeUndefined();
  });

  it("keeps whitespace when trim is off", () => {
    expect(
      getFormDataString(buildFormData([["bio", " hi "]]), "bio", { trim: false }),
    ).toBe(" hi ");
  });

  it("never stringifies a file", () => {
    expect(
      getFormDataString(buildFormData([["doc", new File(["x"], "a.txt")]]), "doc"),
    ).toBeUndefined();
  });

  it("takes the first of repeated values and tolerates null", () => {
    expect(
      getFormDataString(
        buildFormData([
          ["tag", "a"],
          ["tag", "b"],
        ]),
        "tag",
      ),
    ).toBe("a");
    expect(getFormDataString(null as unknown as FormData, "x")).toBeUndefined();
  });
});
