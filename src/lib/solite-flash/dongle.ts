// What the flasher's logic needs from a dongle. `EsptoolDongle` (esptool-dongle.ts) implements it over esptool-js in
// the browser and in Node (the hardware script); the tests use a fake one. Offsets and sizes are bytes.

export interface Dongle {
  /** The ROM's chip name: "ESP32" for the original ESP32 (an S3 or a C3 reads "ESP32-S3"...). */
  readonly chipName: string;
  /** The silicon revision: v3.1 is { major: 3, minor: 1 }. */
  readonly chipRevision: { major: number; minor: number };
  /** Lower case, colon-separated. */
  readonly mac: string;
  readonly flashSizeBytes: number;
  readReg(address: number): Promise<number>;
  /** Reads a region; `onProgress(done, total)` is called as bytes arrive. */
  readFlash(offset: number, size: number, onProgress?: (done: number, total: number) => void): Promise<Uint8Array>;
  /** The dongle's own MD5 (the flasher stub's command) of a region, lower-case hex. */
  flashMd5(offset: number, size: number): Promise<string>;
  eraseFlash(): Promise<void>;
  /** Writes `data` at `offset` and checks it against the dongle's MD5; throws when they differ. */
  writeFlash(offset: number, data: Uint8Array, onProgress?: (done: number, total: number) => void): Promise<void>;
  /** Restarts the dongle into its application. */
  reset(): Promise<void>;
}
