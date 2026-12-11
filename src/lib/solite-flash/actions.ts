// The actions of the page (spec 007), over a `Dongle`. Each one reads the dongle again and asks `plan.ts` before it
// writes anything: a stale page, or another script, cannot get a refused write through. Progress goes to a callback.
import type { Dongle } from "./dongle.ts";
import { identify } from "./identify.ts";
import type { Identity } from "./identify.ts";
import type { ReleaseImage } from "./image.ts";
import { plan } from "./plan.ts";
import type { Refusal } from "./plan.ts";
import { FLASH_BYTES } from "./partitions.ts";
import { md5 } from "./md5.ts";

export type Step = "identify" | "read" | "verify" | "erase" | "write" | "check" | "reset";
export type Progress = (step: Step, fraction: number) => void;

export type RestoreRefusal = "badSize" | "uniform" | "otherDongle";
export class Refused extends Error {
  reason: Refusal | RestoreRefusal;
  constructor(reason: Refusal | RestoreRefusal) {
    super(`refused: ${reason}`);
    this.reason = reason;
  }
}

/** A copy of a whole dongle: what the browser saves, and what `box.sh backup` writes. */
export interface Copy {
  /** Lower case, no colons. */
  mac: string;
  name: string;
  data: Uint8Array;
}

/** What the session knows; it lives in memory for this page only (R6). */
export interface Session {
  copy: Copy | null;
}

export interface Options {
  onProgress?: Progress;
  /** « I do not need a way back to this firmware » (R8). */
  noWayBackTicked?: boolean;
}

const macName = (mac: string) => mac.replace(/:/g, "").toLowerCase();
const none: Progress = () => {};

async function checkedIdentity(dongle: Dongle, onProgress: Progress): Promise<Identity> {
  onProgress("identify", 0);
  return identify(dongle);
}

function copyTakenFor(identity: Identity, session: Session): boolean {
  return session.copy !== null && session.copy.mac === macName(identity.mac);
}

/** R6: reads the whole flash, checks it against the dongle's own MD5, and returns the file to offer. */
export async function copy(dongle: Dongle, now: Date, onProgress: Progress = none): Promise<Copy> {
  const id = await checkedIdentity(dongle, onProgress);
  if (plan({ identity: id, image: null, copyTaken: false, noWayBackTicked: false }).copy.ok === false) throw new Refused("unfit");
  const data = await dongle.readFlash(0, FLASH_BYTES, (done, total) => onProgress("read", done / total));
  onProgress("verify", 0);
  if (data.length !== FLASH_BYTES) throw new Error("the read is not 16 MB long");
  if (md5(data) !== (await dongle.flashMd5(0, FLASH_BYTES))) throw new Error("the copy differs from what the dongle holds: read it again");
  onProgress("verify", 1);
  const mac = macName(id.mac);
  return { mac, name: `dongle-${mac}-${now.toISOString().slice(0, 10)}.bin`, data };
}

async function writeAndReset(dongle: Dongle, data: Uint8Array, onProgress: Progress): Promise<void> {
  await dongle.writeFlash(0, data, (done, total) => onProgress("write", done / total));
  onProgress("reset", 0);
  await dongle.reset();
  onProgress("reset", 1);
}

/** R8, R9: a dongle that does not run Solite; erases the whole flash, writes the image, resets. */
export async function install(dongle: Dongle, image: ReleaseImage | null, session: Session, opts: Options = {}): Promise<void> {
  const onProgress = opts.onProgress ?? none;
  const id = await checkedIdentity(dongle, onProgress);
  const p = plan({ identity: id, image, copyTaken: copyTakenFor(id, session), noWayBackTicked: opts.noWayBackTicked ?? false });
  if (!p.install.ok) throw new Refused(p.install.reason);
  onProgress("erase", 0);
  await dongle.eraseFlash();
  onProgress("erase", 1);
  await writeAndReset(dongle, image!.data, onProgress);
}

/** R10: writes the image at 0x0 and never touches `storage`, so the home stays. */
export async function repair(dongle: Dongle, image: ReleaseImage | null, opts: Options = {}): Promise<void> {
  const onProgress = opts.onProgress ?? none;
  const id = await checkedIdentity(dongle, onProgress);
  const p = plan({ identity: id, image, copyTaken: false, noWayBackTicked: false });
  if (!p.repair.ok) throw new Refused(p.repair.reason);
  await writeAndReset(dongle, image!.data, onProgress);
}

/** R12: erases the home too; needs a copy of this dongle and the confirmation of what is lost. */
export async function reinstall(
  dongle: Dongle,
  image: ReleaseImage | null,
  session: Session,
  confirmed: boolean,
  opts: Options = {},
): Promise<void> {
  const onProgress = opts.onProgress ?? none;
  const id = await checkedIdentity(dongle, onProgress);
  const p = plan({ identity: id, image, copyTaken: copyTakenFor(id, session), noWayBackTicked: false });
  if (!p.reinstall.ok) throw new Refused(p.reinstall.reason);
  if (!confirmed) throw new Refused("needsConfirmation");
  onProgress("erase", 0);
  await dongle.eraseFlash();
  onProgress("erase", 1);
  await writeAndReset(dongle, image!.data, onProgress);
}

/** The MAC (12 hex digits) in a copy's file name, `dongle-<mac>-<date>.bin` or box.sh's `dongle-max-<mac>-<date>.bin`. */
export function macOfFileName(name: string): string | null {
  return /(?:^|[/\\])dongle-(?:max-)?([0-9a-f]{12})-/i.exec(name)?.[1]?.toLowerCase() ?? null;
}

/** R13: puts a 16 MB copy back over the whole flash. A name that carries another dongle's MAC needs `confirmOther`. */
export async function restore(
  dongle: Dongle,
  file: { name: string; data: Uint8Array },
  confirmOther: boolean,
  opts: Options = {},
): Promise<void> {
  const onProgress = opts.onProgress ?? none;
  const id = await checkedIdentity(dongle, onProgress);
  const p = plan({ identity: id, image: null, copyTaken: false, noWayBackTicked: false });
  if (!p.restore.ok) throw new Refused(p.restore.reason);
  if (file.data.length !== FLASH_BYTES) throw new Refused("badSize");
  const first = file.data[0];
  if (file.data.every((b) => b === first)) throw new Refused("uniform");
  const named = macOfFileName(file.name);
  if (named !== null && named !== macName(id.mac) && !confirmOther) throw new Refused("otherDongle");
  await writeAndReset(dongle, file.data, onProgress);
}
