// A fake dongle for the installer's tests (spec 007): a 16 MB flash in memory, the eFuse words, and faults to inject.
import { md5 } from "../../src/lib/solite-flash/md5.ts";
import { crc32 } from "../../src/lib/solite-flash/otadata.ts";

export const FLASH = 0x1000000;

const SOLITE_TABLE = [
  ["nvs", 1, 2, 0x9000, 0x6000],
  ["otadata", 1, 0, 0xf000, 0x2000],
  ["phy_init", 1, 1, 0x11000, 0x1000],
  ["ota_0", 0, 0x10, 0x20000, 0x500000],
  ["ota_1", 0, 0x11, 0x520000, 0x500000],
  ["storage", 1, 0x81, 0xa20000, 0x5e0000],
];

/** An ESP-IDF partition table of 32-byte entries, ended by the MD5 entry, 0xC00 bytes. */
export function tableBytes(rows = SOLITE_TABLE) {
  const out = new Uint8Array(0xc00).fill(0xff);
  const view = new DataView(out.buffer);
  rows.forEach(([name, type, subtype, offset, size], i) => {
    const at = i * 32;
    out.fill(0, at, at + 32);
    out[at] = 0xaa;
    out[at + 1] = 0x50;
    out[at + 2] = type;
    out[at + 3] = subtype;
    view.setUint32(at + 4, offset, true);
    view.setUint32(at + 8, size, true);
    out.set(new TextEncoder().encode(name), at + 12);
  });
  out[rows.length * 32] = 0xeb;
  out[rows.length * 32 + 1] = 0xeb;
  return out;
}

export const otherTable = () =>
  tableBytes([
    ["nvs", 1, 2, 0x9000, 0x6000],
    ["factory", 0, 0, 0x10000, 0x100000],
    ["spiffs", 1, 0x82, 0x110000, 0x200000],
  ]);

/** An esp_app_desc_t at 0x20 of `bytes`. */
export function putAppDesc(bytes, at, version, project) {
  bytes.fill(0, at + 0x20, at + 0x70);
  bytes.set([0x32, 0x54, 0xcd, 0xab], at + 0x20);
  bytes.set(new TextEncoder().encode(version), at + 0x30);
  bytes.set(new TextEncoder().encode(project), at + 0x50);
}

/** otadata with the given sequences in its two records (null: erased). */
export function putOtadata(bytes, at, seqs) {
  seqs.forEach((seq, i) => {
    if (seq === null) return;
    const o = at + i * 0x1000;
    const view = new DataView(bytes.buffer);
    view.setUint32(o, seq, true);
    view.setUint32(o + 28, crc32(bytes.subarray(o, o + 4), 0xffffffff), true);
  });
}

/** A whole Solite dongle's flash: its table, the boot data and one app per slot, a home in `storage`. */
export function soliteFlash({
  version = "0.14.4",
  seqs = [1, null],
  other = "0.13.0",
  table = SOLITE_TABLE,
} = {}) {
  const flash = new Uint8Array(FLASH).fill(0xff);
  flash.set(tableBytes(table), 0x8000);
  putOtadata(flash, 0xf000, seqs);
  const slot = (Math.max(...seqs.filter((s) => s !== null)) - 1) % 2;
  putAppDesc(flash, 0x20000, slot === 0 ? version : other, "solite-firmware");
  putAppDesc(flash, 0x520000, slot === 1 ? version : other, "solite-firmware");
  flash.fill(0x5a, 0xa20000, 0xa20000 + 4096); // the home
  return flash;
}

/** A release image: from 0x0, ends before storage, its table at 0x8000. */
export function releaseImage(version = "0.14.5", size = 0x300000) {
  const img = new Uint8Array(size).fill(0xff);
  img.set(tableBytes(), 0x8000);
  putAppDesc(img, 0x20000, version, "solite-firmware");
  img.fill(0xc3, 0x30000, 0x30000 + 1000);
  return img;
}

export class FakeDongle {
  constructor({
    flash,
    chipName = "ESP32",
    major = 3,
    minor = 1,
    mac = "a0:b1:c2:d3:e4:f5",
    flashSizeBytes = FLASH,
    absDone = 0,
    cryptCnt = 0,
    faults = {},
  } = {}) {
    this.flash = flash ?? new Uint8Array(FLASH).fill(0xff);
    this.chipName = chipName;
    this.chipRevision = { major, minor };
    this.mac = mac;
    this.flashSizeBytes = flashSizeBytes;
    this.regs = new Map([
      [0x3ff5a000, (cryptCnt << 20) >>> 0],
      [0x3ff5a018, absDone],
    ]);
    this.faults = faults;
    this.log = [];
    this.resets = 0;
  }
  async readReg(address) {
    return this.regs.get(address) ?? 0;
  }
  async readFlash(offset, size, onProgress) {
    if (this.faults.readError) throw new Error("read error");
    const out = this.flash.slice(offset, offset + size);
    if (this.faults.corruptRead && size === FLASH) out[1234] ^= 0xff;
    onProgress?.(size, size);
    return out;
  }
  async flashMd5(offset, size) {
    return md5(this.flash.subarray(offset, offset + size));
  }
  async eraseFlash() {
    this.log.push("erase");
    this.flash.fill(0xff);
  }
  async writeFlash(offset, data, onProgress) {
    this.log.push(`write ${offset} ${data.length}`);
    this.flash.set(data, offset);
    onProgress?.(data.length, data.length);
    if (this.faults.md5Mismatch) throw new Error("MD5 of file does not match data in flash!");
  }
  async reset() {
    this.resets++;
  }
}
