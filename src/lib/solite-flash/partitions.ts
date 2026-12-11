// ESP-IDF partition table: 32-byte entries from 0x8000, each starting with the bytes AA 50; the table ends at an
// MD5 entry (EB EB) or at erased flash (FF FF).

export const TABLE_OFFSET = 0x8000;
export const TABLE_SIZE = 0xc00;
/** Solite's flash: the Sonoff Dongle Max has 16 MB. */
export const FLASH_BYTES = 0x1000000;

export interface PartitionEntry {
  name: string;
  type: number;
  subtype: number;
  offset: number;
  size: number;
}

export function parsePartitionTable(bytes: Uint8Array): PartitionEntry[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const entries: PartitionEntry[] = [];
  for (let at = 0; at + 32 <= bytes.length; at += 32) {
    if (bytes[at] !== 0xaa || bytes[at + 1] !== 0x50) break;
    let end = at + 12;
    while (end < at + 28 && bytes[end] !== 0) end++;
    entries.push({
      name: new TextDecoder().decode(bytes.subarray(at + 12, end)),
      type: bytes[at + 2]!,
      subtype: bytes[at + 3]!,
      offset: view.getUint32(at + 4, true),
      size: view.getUint32(at + 8, true),
    });
  }
  return entries;
}

export function findPartition(entries: PartitionEntry[], name: string): PartitionEntry | undefined {
  return entries.find((e) => e.name === name);
}
