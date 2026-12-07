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
  unsupportedTypes?: string[];
  undecodable?: boolean;
  failResize?: boolean;
}) {
  const { blobSize = 10, bitmap = { width: 1000, height: 500 } } = options ?? {};
  const close = vi.fn();
  const closeResized = vi.fn();
  const decode = vi.fn(
    (source: File | ImageBitmap, decodeOptions?: ImageBitmapOptions) => {
      if (source instanceof File) {
        return options?.undecodable
          ? Promise.reject(new DOMException("The source image cannot be decoded."))
          : Promise.resolve({ ...bitmap, close });
      }
      if (options?.failResize) return Promise.reject(new Error("resize unsupported"));
      return Promise.resolve({
        width: decodeOptions?.resizeWidth ?? 0,
        height: decodeOptions?.resizeHeight ?? 0,
        close: closeResized,
      });
    },
  );
  vi.stubGlobal("createImageBitmap", decode);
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
        // Like a browser: a type it can't encode comes out as PNG.
        const encodedType =
          args.type && !options?.unsupportedTypes?.includes(args.type)
            ? args.type
            : "image/png";
        return Promise.resolve(
          new Blob([new Uint8Array(blobSize)], { type: encodedType }),
        );
      }
    },
  );
  return { close, closeResized, decode };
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

  it("defaults to JPEG at quality 0.8 for input other than PNG and WebP", async () => {
    installCanvasMocks();
    const result = await compressImage(makeFile("image/bmp", 100, "scan.bmp"));
    expect(captured.convertToBlobArgs).toEqual({ type: "image/jpeg", quality: 0.8 });
    expect(result.type).toBe("image/jpeg");
    expect(result.name).toBe("scan.jpg");
  });

  it("keeps WebP as WebP by default, so a transparent WebP keeps its alpha", async () => {
    installCanvasMocks();
    const result = await compressImage(makeFile("image/webp", 100, "logo.webp"));
    expect(captured.convertToBlobArgs).toEqual({ type: "image/webp", quality: 0.8 });
    expect(result.type).toBe("image/webp");
    expect(result.name).toBe("logo.webp");
  });

  it.each([
    ["image/gif", "spinner.gif"],
    ["image/svg+xml", "icon.svg"],
  ])("returns %s input unchanged by default", async (type, name) => {
    const { decode } = installCanvasMocks();
    const original = makeFile(type, 100, name);
    await expect(compressImage(original, { maxWidth: 10 })).resolves.toBe(original);
    expect(decode).not.toHaveBeenCalled();
  });

  it("re-encodes a GIF when a type is requested", async () => {
    installCanvasMocks();
    const result = await compressImage(makeFile("image/gif", 100, "spinner.gif"), {
      type: "image/png",
    });
    expect(captured.convertToBlobArgs?.type).toBe("image/png");
    expect(result.type).toBe("image/png");
    expect(result.name).toBe("spinner.png");
  });

  it("types and names the output by what the browser encoded, not what was asked", async () => {
    installCanvasMocks({ unsupportedTypes: ["image/avif"] });
    const result = await compressImage(makeFile("image/jpeg", 100, "photo.jpeg"), {
      type: "image/avif",
    });
    expect(captured.convertToBlobArgs?.type).toBe("image/avif");
    expect(result.type).toBe("image/png");
    expect(result.name).toBe("photo.png");
  });

  it("rewrites only the last extension, and adds one to a name without", async () => {
    installCanvasMocks();
    const dotted = await compressImage(makeFile("image/png", 100, "my.logo.png"), {
      type: "image/webp",
    });
    expect(dotted.name).toBe("my.logo.webp");
    const bare = await compressImage(makeFile("", 100, "upload"));
    expect(bare.type).toBe("image/jpeg");
    expect(bare.name).toBe("upload.jpg");
    const hidden = await compressImage(makeFile("image/png", 100, ".avatar"), {
      type: "image/jpeg",
    });
    expect(hidden.name).toBe(".avatar.jpg");
  });

  it("honours a requested type even when the unresized conversion is larger", async () => {
    installCanvasMocks({ blobSize: 500 });
    const original = makeFile("image/png", 100, "chart.png");
    const result = await compressImage(original, { type: "image/jpeg" });
    expect(result).not.toBe(original);
    expect(result.type).toBe("image/jpeg");
    expect(result.name).toBe("chart.jpg");
    expect(result.size).toBe(500);
  });

  it("re-encodes when the requested type is the file's own, so the copy drops its metadata", async () => {
    installCanvasMocks({ blobSize: 500 });
    const original = makeFile("image/jpeg", 100, "photo.jpg");
    const result = await compressImage(original, { type: "image/jpeg" });
    expect(result).not.toBe(original);
    expect(result.name).toBe("photo.jpg");
  });

  it("returns a resized conversion to the requested type even when it is larger", async () => {
    installCanvasMocks({ blobSize: 500 });
    const original = makeFile("image/png", 100, "chart.png");
    const result = await compressImage(original, { maxWidth: 500, type: "image/webp" });
    expect(result).not.toBe(original);
    expect(result.type).toBe("image/webp");
    expect(result.name).toBe("chart.webp");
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

  it("reads null options as none", async () => {
    installCanvasMocks();
    const result = await compressImage(makeFile("image/png", 100, "chart.png"), null);
    expect(captured.convertToBlobArgs).toEqual({ type: "image/png", quality: 0.8 });
    expect(result.name).toBe("chart.png");
  });

  it("decodes with the EXIF orientation applied", async () => {
    const { decode } = installCanvasMocks();
    const original = makeFile("image/jpeg");
    await compressImage(original);
    expect(decode).toHaveBeenCalledOnce();
    expect(decode).toHaveBeenCalledWith(original, { imageOrientation: "from-image" });
  });

  it("resamples to the capped size at high quality and closes both bitmaps", async () => {
    const { decode, close, closeResized } = installCanvasMocks();
    await compressImage(makeFile("image/jpeg"), { maxWidth: 500 });
    expect(decode).toHaveBeenCalledTimes(2);
    expect(decode).toHaveBeenLastCalledWith(expect.objectContaining({ width: 1000 }), {
      resizeWidth: 500,
      resizeHeight: 250,
      resizeQuality: "high",
    });
    expect(close).toHaveBeenCalledOnce();
    expect(closeResized).toHaveBeenCalledOnce();
  });

  it("still resizes on the canvas when the browser can't resample the bitmap", async () => {
    const { close } = installCanvasMocks({ failResize: true });
    const original = makeFile("image/jpeg");
    const result = await compressImage(original, { maxWidth: 500 });
    expect(result).not.toBe(original);
    expect(captured.width).toBe(500);
    expect(captured.height).toBe(250);
    expect(close).toHaveBeenCalledOnce();
  });

  it("resolves with the original file when the browser can't decode it, such as HEIC in Chrome", async () => {
    installCanvasMocks({ undecodable: true });
    const original = makeFile("image/heic", 100, "IMG_0001.heic");
    await expect(
      compressImage(original, { maxWidth: 500, type: "image/jpeg" }),
    ).resolves.toBe(original);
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
