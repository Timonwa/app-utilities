import { describe, expect, it } from "vitest";
import { getFormDataFile } from "./index.js";

describe("getFormDataFile", () => {
  it("returns a chosen file", () => {
    const data = new FormData();
    data.append("avatar", new File(["abc"], "me.png", { type: "image/png" }));
    expect(getFormDataFile(data, "avatar")?.name).toBe("me.png");
  });

  it("reads an untouched file input as absent", () => {
    const data = new FormData();
    data.append("avatar", new File([], ""));
    expect(getFormDataFile(data, "avatar")).toBeUndefined();
  });

  it("returns a real zero-byte file, which keeps its name", () => {
    const data = new FormData();
    data.append("empty", new File([], "empty.txt"));
    expect(getFormDataFile(data, "empty")?.name).toBe("empty.txt");
  });

  it("returns undefined for text, missing fields and null", () => {
    const data = new FormData();
    data.append("note", "hello");
    expect(getFormDataFile(data, "note")).toBeUndefined();
    expect(getFormDataFile(data, "missing")).toBeUndefined();
    expect(getFormDataFile(null as unknown as FormData, "x")).toBeUndefined();
  });
});
