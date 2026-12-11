// What is plugged in (spec 007 R4, R5): the chip, its revision, the MAC, the flash, whether the dongle is fit for
// Solite, and what it runs. The guards are those of Solite's `box.sh identify`. No eFuse is ever written.
import type { Dongle } from "./dongle.ts";
import { FLASH_BYTES, TABLE_OFFSET, TABLE_SIZE, findPartition, parsePartitionTable } from "./partitions.ts";
import { APP_DESC_READ, parseAppDesc } from "./appdesc.ts";
import { OTADATA_READ, bootSlot } from "./otadata.ts";

// eFuse registers of the ESP32, from esptool's ESP32 target (esptool/targets/esp32.py, v4.x):
//   EFUSE_RD_REG_BASE = 0x3FF5A000; EFUSE_SPI_BOOT_CRYPT_CNT_REG = EFUSE_RD_REG_BASE, mask 0x7F << 20 (FLASH_CRYPT_CNT);
//   EFUSE_RD_ABS_DONE_REG = EFUSE_RD_REG_BASE + 0x18, ABS_DONE_0 = 1 << 4, ABS_DONE_1 = 1 << 5 (counted from rev 3).
export const EFUSE_RD_REG_BASE = 0x3ff5a000;
export const EFUSE_FLASH_CRYPT_CNT_REG = EFUSE_RD_REG_BASE;
export const EFUSE_FLASH_CRYPT_CNT_SHIFT = 20;
export const EFUSE_FLASH_CRYPT_CNT_MASK = 0x7f;
export const EFUSE_ABS_DONE_REG = EFUSE_RD_REG_BASE + 0x18;
export const ABS_DONE_0 = 1 << 4;
export const ABS_DONE_1 = 1 << 5;

export type UnfitReason = "notEsp32" | "oldRevision" | "flashSize" | "secureBoot" | "flashEncryption";

export type Firmware =
  | { kind: "solite"; version: string; slot: 0 | 1 }
  | { kind: "other" }
  | { kind: "empty" };

export interface Identity {
  chip: string;
  revision: { major: number; minor: number };
  mac: string;
  flashBytes: number;
  secureBoot: boolean;
  flashEncryption: boolean;
  /** Empty when the dongle is fit; every write is refused otherwise. */
  unfit: UnfitReason[];
  firmware: Firmware;
  /** The 0xC00 bytes of the dongle's partition table, as read. */
  table: Uint8Array;
}

export async function identify(dongle: Dongle): Promise<Identity> {
  const { major } = dongle.chipRevision;
  const isEsp32 = dongle.chipName === "ESP32";
  const unfit: UnfitReason[] = [];
  let secureBoot = false;
  let flashEncryption = false;
  if (!isEsp32) unfit.push("notEsp32");
  else {
    const abs = await dongle.readReg(EFUSE_ABS_DONE_REG);
    secureBoot = (abs & ABS_DONE_0) !== 0 || (major >= 3 && (abs & ABS_DONE_1) !== 0);
    const cnt =
      ((await dongle.readReg(EFUSE_FLASH_CRYPT_CNT_REG)) >>> EFUSE_FLASH_CRYPT_CNT_SHIFT) & EFUSE_FLASH_CRYPT_CNT_MASK;
    // Any bit of the counter refuses the dongle, as box.sh does: an odd count means encryption is on (esptool's
    // rule), an even non-zero count means it was on once, and such a dongle is not one to write blind.
    flashEncryption = cnt !== 0;
    if (major < 3) unfit.push("oldRevision");
  }
  if (dongle.flashSizeBytes !== FLASH_BYTES) unfit.push("flashSize");
  if (secureBoot) unfit.push("secureBoot");
  if (flashEncryption) unfit.push("flashEncryption");

  const table = isEsp32 ? await dongle.readFlash(TABLE_OFFSET, TABLE_SIZE) : new Uint8Array(TABLE_SIZE).fill(0xff);
  return {
    chip: dongle.chipName,
    revision: dongle.chipRevision,
    mac: dongle.mac,
    flashBytes: dongle.flashSizeBytes,
    secureBoot,
    flashEncryption,
    unfit,
    firmware: unfit.includes("secureBoot") || unfit.includes("flashEncryption") ? { kind: "other" } : await readFirmware(dongle, table),
    table,
  };
}

/** Solite = the partition table has `storage`, `otadata`, `ota_0` and `ota_1`, and the slot the boot data selects holds a Solite app. */
export async function readFirmware(dongle: Dongle, table: Uint8Array): Promise<Firmware> {
  const entries = parsePartitionTable(table);
  if (entries.length === 0) return { kind: "empty" };
  const storage = findPartition(entries, "storage");
  const otadata = findPartition(entries, "otadata");
  const slots = [findPartition(entries, "ota_0"), findPartition(entries, "ota_1")];
  if (!storage || !otadata || !slots[0] || !slots[1]) return { kind: "other" };
  const slot = bootSlot(await dongle.readFlash(otadata.offset, OTADATA_READ));
  const app = slots[slot]!;
  const desc = parseAppDesc(await dongle.readFlash(app.offset, APP_DESC_READ));
  if (!desc || !desc.project.startsWith("solite")) return { kind: "other" };
  return { kind: "solite", version: desc.version, slot };
}
