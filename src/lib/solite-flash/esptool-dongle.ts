// `Dongle` over esptool-js: the same flasher stub and commands as esptool.py, over Web Serial in the browser and,
// through a shim, over a serial port in Node (scripts/hw/solite-dongle.mjs). esptool-js is a pinned dependency that
// Vite bundles, its stub flasher included: nothing is fetched from another host.
import { ESPLoader, Transport } from "esptool-js";
import type { Dongle } from "./dongle.ts";
import { md5 } from "./md5.ts";
import { EFUSE_RD_REG_BASE } from "./identify.ts";

/** One read command per this many bytes: esptool-js appends every packet to one buffer, so a 16 MB read in one command is quadratic. */
const READ_CHUNK = 0x40000;

/** The bytes the stub answers for a read are appended as they arrive; the page shows `done / total`. */
type Progress = (done: number, total: number) => void;

export class ConnectError extends Error {}

export class EsptoolDongle implements Dongle {
  readonly chipName: string;
  readonly chipRevision: { major: number; minor: number };
  readonly mac: string;
  readonly flashSizeBytes: number;
  private loader: ESPLoader;
  private transport: Transport;

  private constructor(loader: ESPLoader, transport: Transport, facts: { chipName: string; major: number; minor: number; mac: string; flashSizeBytes: number }) {
    this.loader = loader;
    this.transport = transport;
    this.chipName = facts.chipName;
    this.chipRevision = { major: facts.major, minor: facts.minor };
    this.mac = facts.mac;
    this.flashSizeBytes = facts.flashSizeBytes;
  }

  /**
   * Connects at 921600 baud; esptool-js itself goes back to 115200 when the faster speed does not hold. When the
   * connection fails altogether, one more try at 115200 (R2). `log` receives esptool-js's lines.
   */
  static async connect(port: SerialPort, log: (line: string) => void = () => {}): Promise<EsptoolDongle> {
    let last: unknown;
    for (const baudrate of [921600, 115200]) {
      const transport = new Transport(port, false);
      const loader = new ESPLoader({
        transport,
        baudrate,
        romBaudrate: 115200,
        terminal: { clean() {}, writeLine: (d: string) => log(d), write: (d: string) => log(d) },
      });
      try {
        await loader.main();
        const chip = loader.chip;
        const major = chip.getChipRevision ? await chip.getChipRevision(loader) : 0;
        // The minor revision, from esptool's ESP32 target (get_minor_chip_version): EFUSE_BLK0_RDATA5 bits 24..25.
        const minor = ((await loader.readReg(EFUSE_RD_REG_BASE + 4 * 5)) >>> 24) & 0x3;
        const size = await loader.detectFlashSize();
        return new EsptoolDongle(loader, transport, {
          chipName: chip.CHIP_NAME,
          major,
          minor,
          mac: (await chip.readMac(loader)).toLowerCase(),
          flashSizeBytes: size ? loader.flashSizeBytes(size as Parameters<ESPLoader["flashSizeBytes"]>[0]) : 0,
        });
      } catch (e) {
        last = e;
        await transport.disconnect().catch(() => {});
      }
    }
    throw new ConnectError(last instanceof Error ? last.message : String(last));
  }

  readReg(address: number): Promise<number> {
    return this.loader.readReg(address);
  }

  async readFlash(offset: number, size: number, onProgress?: Progress): Promise<Uint8Array> {
    const out = new Uint8Array(size);
    for (let done = 0; done < size; ) {
      const n = Math.min(READ_CHUNK, size - done);
      const base = done;
      const chunk = await this.loader.readFlash(offset + done, n, (_packet, got) => onProgress?.(base + got, size));
      out.set(chunk.subarray(0, n), done);
      done += n;
    }
    return out;
  }

  flashMd5(offset: number, size: number): Promise<string> {
    return this.loader.flashMd5sum(offset, size);
  }

  async eraseFlash(): Promise<void> {
    await this.loader.eraseFlash();
  }

  async writeFlash(offset: number, data: Uint8Array, onProgress?: Progress): Promise<void> {
    await this.loader.writeFlash({
      fileArray: [{ data, address: offset }],
      flashMode: "keep",
      flashFreq: "keep",
      flashSize: "keep",
      eraseAll: false,
      compress: true,
      reportProgress: (_i, written, total) => onProgress?.(written, total),
      calculateMD5Hash: md5,
    });
  }

  async reset(): Promise<void> {
    // esptool-js's hard reset only releases RTS (it expects the chip held in reset already). A full pulse, EN low then
    // high with IO0 high, restarts the chip whatever state the lines were left in; seen on hardware, in a browser.
    await this.transport.setDTR(false);
    await this.transport.setRTS(true);
    await new Promise((r) => setTimeout(r, 100));
    await this.loader.after("hard_reset");
  }

  /**
   * Closes the port (after a reset the dongle runs its application). R17: esptool-js's `disconnect` waits for the
   * port's streams to unlock with no limit, so it is raced against `limitMs`; a port that does not close in time is
   * left to the browser and the caller carries on.
   */
  async close(limitMs = 2000): Promise<void> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<void>((resolve) => {
      timer = setTimeout(resolve, limitMs);
    });
    try {
      await Promise.race([this.transport.disconnect(), late]);
    } finally {
      clearTimeout(timer);
    }
  }
}
