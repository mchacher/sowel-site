// The slot that boots. otadata holds two 32-byte records, at its start and 0x1000 later: ota_seq (u32), a 20-byte
// label, a state (u32) and the CRC32 of ota_seq (u32 at +28). A record is valid when its sequence is not 0xFFFFFFFF
// and its CRC matches (ESP-IDF's otatool.py: binascii.crc32(seq, 0xFFFFFFFF)). The valid record with the highest
// sequence wins and boots slot (seq - 1) mod 2; skipping a record whose state is INVALID or ABORTED; with none valid the bootloader starts ota_0.

export const OTADATA_READ = 0x1000 + 32;

/** zlib's CRC32 with a start value, as Python's binascii.crc32(data, start). */
export function crc32(data: Uint8Array, start = 0): number {
  let c = (start ^ 0xffffffff) >>> 0;
  for (const byte of data) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
}

/** `otadata` is the start of the otadata partition (at least OTADATA_READ bytes). */
export function bootSlot(otadata: Uint8Array): 0 | 1 {
  const view = new DataView(otadata.buffer, otadata.byteOffset, otadata.byteLength);
  let best = 0;
  for (const at of [0, 0x1000]) {
    if (at + 32 > otadata.length) continue;
    const seq = view.getUint32(at, true);
    if (seq === 0xffffffff) continue;
    if (view.getUint32(at + 28, true) !== crc32(otadata.subarray(at, at + 4), 0xffffffff)) continue;
    // A record rolled back (INVALID 3) or aborted (4) is skipped by the bootloader too.
    const state = view.getUint32(at + 24, true);
    if (state === 3 || state === 4) continue;
    if (seq > best) best = seq;
  }
  return best === 0 ? 0 : (((best - 1) % 2) as 0 | 1);
}
