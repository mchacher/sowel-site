// The release image (spec 007 R14): a merged flash image from 0x0 that ends before `storage`. It is only ever built by
// `loadImage`, which checks the size and the SHA-256 the site pinned in solite-release.json, so a write never takes
// bytes nobody verified.
import { TABLE_OFFSET, TABLE_SIZE } from "./partitions.ts";

export interface ReleaseImage {
  version: string;
  data: Uint8Array;
  /** The image's own partition table, 0xC00 bytes from 0x8000, padded with 0xFF when shorter. */
  table: Uint8Array;
}

export interface ReleasePin {
  version: string;
  sha256: string;
  size: number;
}

export async function sha256Hex(data: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", data as BufferSource);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function loadImage(data: Uint8Array, pin: ReleasePin): Promise<ReleaseImage> {
  if (data.length !== pin.size) throw new Error(`the image is ${data.length} bytes, the release says ${pin.size}`);
  if ((await sha256Hex(data)) !== pin.sha256) throw new Error("the image's SHA-256 is not the release's");
  if (data.length < TABLE_OFFSET + 32) throw new Error("the image has no partition table");
  const table = new Uint8Array(TABLE_SIZE).fill(0xff);
  table.set(data.subarray(TABLE_OFFSET, TABLE_OFFSET + TABLE_SIZE));
  return { version: pin.version, data, table };
}
