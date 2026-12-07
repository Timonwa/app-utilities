import { afterEach, describe, expect, it, vi } from "vitest";
import { downloadBlobAsFile } from "./index.js";

function installDocument(options?: { withoutBody?: boolean }) {
  const link = {
    href: "",
    download: "",
    rel: "",
    style: { display: "" },
    click: vi.fn(),
    remove: vi.fn(),
  };
  const append = vi.fn();
  vi.stubGlobal("document", {
    createElement: vi.fn(() => link),
    body: options?.withoutBody ? null : { append },
  });
  const createObjectURL = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:fake");
  const revokeObjectURL = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  return { link, append, createObjectURL, revokeObjectURL };
}

describe("downloadBlobAsFile", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("clicks an attached download link and revokes the URL later", () => {
    vi.useFakeTimers();
    const { link, append, revokeObjectURL } = installDocument();
    expect(
      downloadBlobAsFile(new Blob(["a,b"], { type: "text/csv" }), "orders.csv"),
    ).toBe(true);
    expect(link.download).toBe("orders.csv");
    expect(link.href).toBe("blob:fake");
    expect(append).toHaveBeenCalledWith(link);
    expect(link.click).toHaveBeenCalledOnce();
    expect(link.remove).toHaveBeenCalledOnce();
    expect(revokeObjectURL).not.toHaveBeenCalled();
    vi.runAllTimers();
    expect(revokeObjectURL).toHaveBeenCalledWith("blob:fake");
  });

  it("falls back to a default name", () => {
    vi.useFakeTimers();
    const { link } = installDocument();
    downloadBlobAsFile(new Blob(["x"]), "  ");
    expect(link.download).toBe("download");
  });

  it("returns false, without creating an object URL, before document.body exists", () => {
    const { createObjectURL } = installDocument({ withoutBody: true });
    expect(downloadBlobAsFile(new Blob(["x"]), "a.txt")).toBe(false);
    expect(createObjectURL).not.toHaveBeenCalled();
  });

  it("reads a null Blob as missing and a null name as empty", () => {
    vi.useFakeTimers();
    const { link, createObjectURL } = installDocument();
    expect(downloadBlobAsFile(null, "a.txt")).toBe(false);
    expect(downloadBlobAsFile(undefined, "a.txt")).toBe(false);
    expect(createObjectURL).not.toHaveBeenCalled();
    expect(downloadBlobAsFile(new Blob(["x"]), null)).toBe(true);
    expect(link.download).toBe("download");
  });

  it("returns false outside a browser or for a non-Blob", () => {
    expect(downloadBlobAsFile(new Blob(["x"]), "a.txt")).toBe(false);
    installDocument();
    expect(downloadBlobAsFile("not a blob" as never, "a.txt")).toBe(false);
  });
});
