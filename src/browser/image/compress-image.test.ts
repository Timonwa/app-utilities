import { afterEach, describe, expect, it, vi } from "vitest";
import { compressImage } from "./index.js";

interface CanvasCapture {
  width: number;
  height: number;
  convertToBlobArgs: { type?: string; quality?: number } | undefined;
}

const captured: CanvasCapture = { width: 0, height: 0, convertToBlobArgs: undefined };

function installCanvasMocks(options?: {
  blobSize?: number;
  bitmap?: { width: number; height: number };
  nullContext?: boolean;
}) {
  const { blobSize = 10, bitmap = { width: 1000, height: 500 } } = options ?? {};
  const close = vi.fn();
  vi.stubGlobal("createImageBitmap", (_file: File) =>
    Promise.resolve({ ...bitmap, close }),
  );
  vi.stubGlobal(
    "OffscreenCanvas",
    class {
      width: number;
      height: number;
      constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
        captured.width = width;
        captured.height = height;
      }
      getContext() {
        return options?.nullContext ? null : { drawImage: vi.fn() };
      }
      convertToBlob(args: { type?: string; quality?: number }) {
        captured.convertToBlobArgs = args;
        return Promise.resolve(new Blob([new Uint8Array(blobSize)]));
      }
    },
  );
  return { close };
}

const makeFile = (type: string, bytes = 100, name = "photo.img") =>
  new File([new Uint8Array(bytes)], name, { type });

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("compressImage", () => {
  it("scales down to maxWidth preserving the aspect ratio", async () => {
    installCanvasMocks();
    await compressImage(makeFile("image/jpeg"), { maxWidth: 500 });
    expect(captured.width).toBe(500);
    expect(captured.height).toBe(250);
  });

  it("scales down to maxHeight preserving the aspect ratio", async () => {
    installCanvasMocks();
    await compressImage(makeFile("image/jpeg"), { maxHeight: 250 });
    expect(captured.width).toBe(500);
    expect(captured.height).toBe(250);
  });

  it("applies both constraints when both bind", async () => {
    installCanvasMocks();
    await compressImage(makeFile("image/jpeg"), { maxWidth: 500, maxHeight: 100 });
    expect(captured.width).toBe(200);
    expect(captured.height).toBe(100);
  });

  it("never upscales when the image is already within bounds", async () => {
    installCanvasMocks();
    await compressImage(makeFile("image/jpeg"), { maxWidth: 4000, maxHeight: 4000 });
    expect(captured.width).toBe(1000);
    expect(captured.height).toBe(500);
  });

  it("defaults to JPEG at quality 0.8 for non-PNG input", async () => {
    installCanvasMocks();
    const result = await compressImage(makeFile("image/webp"));
    expect(captured.convertToBlobArgs).toEqual({ type: "image/jpeg", quality: 0.8 });
    expect(result.type).toBe("image/jpeg");
  });

  it("keeps PNG as PNG by default and honours an explicit type", async () => {
    installCanvasMocks();
    await compressImage(makeFile("image/png"));
    expect(captured.convertToBlobArgs?.type).toBe("image/png");
    await compressImage(makeFile("image/png"), { type: "image/webp" });
    expect(captured.convertToBlobArgs?.type).toBe("image/webp");
  });

  it("keeps the original file name on the compressed output", async () => {
    installCanvasMocks();
    const result = await compressImage(makeFile("image/jpeg", 100, "pic.jpg"));
    expect(result.name).toBe("pic.jpg");
  });

  it("returns the original file when compression came out larger", async () => {
    installCanvasMocks({ blobSize: 500 });
    const original = makeFile("image/png", 100);
    await expect(compressImage(original)).resolves.toBe(original);
  });

  it("returns the resized file even when it came out larger than the original", async () => {
    installCanvasMocks({ blobSize: 500 });
    const original = makeFile("image/jpeg", 100);
    const result = await compressImage(original, { maxWidth: 500 });
    expect(result).not.toBe(original);
    expect(result.size).toBe(500);
    expect(captured.width).toBe(500);
  });

  it("throws when a 2d context cannot be created, and still closes the bitmap", async () => {
    const { close } = installCanvasMocks({ nullContext: true });
    await expect(compressImage(makeFile("image/jpeg"))).rejects.toThrow(
      "Failed to get canvas context",
    );
    expect(close).toHaveBeenCalledOnce();
  });

  it("closes the bitmap on success", async () => {
    const { close } = installCanvasMocks();
    await compressImage(makeFile("image/jpeg"));
    expect(close).toHaveBeenCalledOnce();
  });

  it.each([0, -500, Number.NaN, Number.POSITIVE_INFINITY])(
    "ignores a maxWidth or maxHeight of %s",
    async (cap) => {
      installCanvasMocks();
      await compressImage(makeFile("image/jpeg"), { maxWidth: cap, maxHeight: cap });
      expect(captured.width).toBe(1000);
      expect(captured.height).toBe(500);
    },
  );

  it("floors fractional caps to whole pixels", async () => {
    installCanvasMocks();
    await compressImage(makeFile("image/jpeg"), { maxWidth: 499.9 });
    expect(captured.width).toBe(499);
    expect(captured.height).toBe(250);
  });

  it("never shrinks a dimension below one pixel", async () => {
    installCanvasMocks({ bitmap: { width: 10_000, height: 1 } });
    await compressImage(makeFile("image/jpeg"), { maxWidth: 100 });
    expect(captured.width).toBe(100);
    expect(captured.height).toBe(1);

    installCanvasMocks();
    await compressImage(makeFile("image/jpeg"), { maxWidth: 0.5 });
    expect(captured.width).toBe(1);
    expect(captured.height).toBe(1);
  });

  it("resolves with the original file outside a browser", async () => {
    vi.stubGlobal("createImageBitmap", undefined);
    vi.stubGlobal("OffscreenCanvas", undefined);
    const original = makeFile("image/jpeg");
    await expect(compressImage(original, { maxWidth: 500 })).resolves.toBe(original);
  });

  it("resolves with the original file when OffscreenCanvas is missing", async () => {
    installCanvasMocks();
    vi.stubGlobal("OffscreenCanvas", undefined);
    const original = makeFile("image/jpeg");
    await expect(compressImage(original, { maxWidth: 500 })).resolves.toBe(original);
  });
});
