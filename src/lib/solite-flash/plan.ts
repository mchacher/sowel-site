// What the page may offer, and why not (spec 007 R5, R7b, R8, R10 to R13). Pure: the page renders its answer and
// `actions.ts` asks it again before every write, so the page is not the only guard.
import type { Identity } from "./identify.ts";
import type { ReleaseImage } from "./image.ts";
import { findPartition, parsePartitionTable } from "./partitions.ts";

export type Refusal =
  | "unfit" // R5: the dongle is not fit, see identity.unfit
  | "noImage" // R14: the release's image is missing or its SHA-256 does not match
  | "needsCopy" // R7b: a copy of the dongle as it is now, on disk, taken first
  | "needsConfirmation" // R12: the loss of the home not confirmed
  | "isSolite" // R8: install is not for a Solite dongle
  | "notSolite" // R10, R12: repair and reinstall are for a Solite dongle
  | "tableDiffers" // R11: the home cannot be kept
  | "imageOverStorage"; // R10: the image would reach `storage`

export type Allowed = { ok: true } | { ok: false; reason: Refusal };

export interface PlanInput {
  identity: Identity;
  /** null when the release's image is not loaded or failed its check. */
  image: ReleaseImage | null;
  /** R7: a checked copy of this dongle, on disk, from this connection, with no write since. */
  copyTaken: boolean;
}

export interface Plan {
  copy: Allowed;
  install: Allowed;
  repair: Allowed;
  reinstall: Allowed;
  restore: Allowed;
}

const yes: Allowed = { ok: true };
const no = (reason: Refusal): Allowed => ({ ok: false, reason });

/** True when the two partition tables are the same byte for byte, the 0xFF padding ignored. */
export function sameTable(a: Uint8Array, b: Uint8Array): boolean {
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) if ((a[i] ?? 0xff) !== (b[i] ?? 0xff)) return false;
  return true;
}

export function plan({ identity, image, copyTaken }: PlanInput): Plan {
  if (identity.unfit.length > 0) {
    const refused = no("unfit");
    return { copy: refused, install: refused, repair: refused, reinstall: refused, restore: refused };
  }
  const solite = identity.firmware.kind === "solite";

  const withImage = (a: Allowed): Allowed => (image ? a : no("noImage"));

  // R7b: no tick skips the copy; an "Empty" dongle may be a cut-off write with its home still in `storage`.
  const install = solite ? no("isSolite") : copyTaken ? yes : no("needsCopy");

  let repair: Allowed = yes;
  if (!solite) repair = no("notSolite");
  else if (image && !sameTable(identity.table, image.table)) repair = no("tableDiffers");
  else if (image) {
    const storage = findPartition(parsePartitionTable(identity.table), "storage");
    if (!storage || image.data.length > storage.offset) repair = no("imageOverStorage");
  }

  const reinstall = !solite ? no("notSolite") : copyTaken ? yes : no("needsCopy");

  return {
    copy: yes,
    install: withImage(install),
    repair: withImage(repair),
    reinstall: withImage(reinstall),
    restore: copyTaken ? yes : no("needsCopy"),
  };
}
