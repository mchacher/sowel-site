import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { md5 } from "../src/lib/solite-flash/md5.ts";
import { findPartition, parsePartitionTable } from "../src/lib/solite-flash/partitions.ts";
import { parseAppDesc } from "../src/lib/solite-flash/appdesc.ts";
import { bootSlot } from "../src/lib/solite-flash/otadata.ts";
import { identify } from "../src/lib/solite-flash/identify.ts";
import { loadImage } from "../src/lib/solite-flash/image.ts";
import { plan } from "../src/lib/solite-flash/plan.ts";
import {
  Refused,
  copy,
  install,
  macOfFileName,
  reinstall,
  repair,
  restore,
} from "../src/lib/solite-flash/actions.ts";
import {
  FLASH,
  FakeDongle,
  otherTable,
  putAppDesc,
  putOtadata,
  releaseImage,
  soliteFlash,
  tableBytes,
} from "./lib/fake-dongle.mjs";

const pinFor = (data, version = "0.14.5") => ({
  version,
  size: data.length,
  sha256: createHash("sha256").update(data).digest("hex"),
});
const imageOf = async (data = releaseImage()) => loadImage(data, pinFor(data));
const solite = (over = {}, flash = soliteFlash()) => new FakeDongle({ flash, ...over });
const refusedWith = (reason) => (e) => e instanceof Refused && e.reason === reason;

test("md5 agrees with node's on the edges of its blocks", () => {
  for (const n of [0, 1, 55, 56, 63, 64, 65, 1000, 100000]) {
    const data = Uint8Array.from({ length: n }, (_, i) => (i * 31 + 7) & 255);
    assert.equal(md5(data), createHash("md5").update(data).digest("hex"), `${n} bytes`);
  }
});

test("partitions: Solite's table gives its entries", () => {
  const e = parsePartitionTable(tableBytes());
  assert.deepEqual(
    e.map((x) => x.name),
    ["nvs", "otadata", "phy_init", "ota_0", "ota_1", "storage"],
  );
  assert.equal(findPartition(e, "storage").offset, 0xa20000);
  assert.equal(findPartition(e, "ota_1").size, 0x500000);
});

test("partitions: an empty flash has none, a table without storage has no storage", () => {
  assert.deepEqual(parsePartitionTable(new Uint8Array(0xc00).fill(0xff)), []);
  assert.equal(findPartition(parsePartitionTable(otherTable()), "storage"), undefined);
});

test("appdesc: Solite's image says solite 0.14.4; erased flash has none", () => {
  const app = new Uint8Array(0x100).fill(0xff);
  putAppDesc(app, 0, "0.14.4", "solite-firmware");
  assert.deepEqual(parseAppDesc(app.subarray(0, 0x70)), {
    version: "0.14.4",
    project: "solite-firmware",
  });
  assert.equal(parseAppDesc(new Uint8Array(0x100).fill(0xff)), null);
});

test("otadata: erased boots ota_0; the higher valid sequence wins; a bad CRC is ignored", () => {
  const blank = new Uint8Array(0x2000).fill(0xff);
  assert.equal(bootSlot(blank), 0);
  const one = blank.slice();
  putOtadata(one, 0, [1, 2]);
  assert.equal(bootSlot(one), 1);
  putOtadata(one, 0, [3, 2]);
  assert.equal(bootSlot(one), 0);
  const bad = blank.slice();
  putOtadata(bad, 0, [1, 2]);
  bad[0x1000 + 28] ^= 1; // the record of seq 2 no longer checks
  assert.equal(bootSlot(bad), 0);
});

test("identify: a Solite dongle shows chip, revision, MAC, 16 MB and its version", async () => {
  const id = await identify(solite());
  assert.equal(id.chip, "ESP32");
  assert.deepEqual(id.revision, { major: 3, minor: 1 });
  assert.equal(id.mac, "a0:b1:c2:d3:e4:f5");
  assert.equal(id.flashBytes, FLASH);
  assert.deepEqual(id.unfit, []);
  assert.deepEqual(id.firmware, { kind: "solite", version: "0.14.4", slot: 0 });
});

test("identify: the slot the boot data selects gives the version", async () => {
  const id = await identify(solite({}, soliteFlash({ version: "0.14.5", seqs: [1, 2] })));
  assert.deepEqual(id.firmware, { kind: "solite", version: "0.14.5", slot: 1 });
});

test("identify: empty flash, another firmware, a Solite-shaped table with another app", async () => {
  assert.deepEqual((await identify(new FakeDongle())).firmware, { kind: "empty" });
  const other = new Uint8Array(FLASH).fill(0xff);
  other.set(otherTable(), 0x8000);
  assert.deepEqual((await identify(new FakeDongle({ flash: other }))).firmware, { kind: "other" });
  const flash = soliteFlash();
  putAppDesc(flash, 0x20000, "1.0", "someone-else");
  assert.deepEqual((await identify(new FakeDongle({ flash }))).firmware, { kind: "other" });
});

test("identify: each unfit reason, and the eFuse counter's odd and even bits", async () => {
  const reasons = async (over) => (await identify(solite(over))).unfit;
  assert.deepEqual(await reasons({ major: 1 }), ["oldRevision"]);
  assert.deepEqual(await reasons({ flashSizeBytes: 4 * 1024 * 1024 }), ["flashSize"]);
  assert.deepEqual(await reasons({ chipName: "ESP32-S3" }), ["notEsp32"]);
  assert.deepEqual(await reasons({ absDone: 1 << 4 }), ["secureBoot"]);
  assert.deepEqual(await reasons({ absDone: 1 << 5 }), ["secureBoot"]);
  assert.deepEqual(
    await reasons({ absDone: 1 << 5, major: 1 }),
    ["oldRevision"],
    "ABS_DONE_1 counts from revision 3 only",
  );
  assert.deepEqual(await reasons({ cryptCnt: 1 }), ["flashEncryption"]);
  assert.deepEqual(
    await reasons({ cryptCnt: 3 }),
    ["flashEncryption"],
    "two bits set: refused, as box.sh",
  );
  assert.deepEqual(await reasons({ cryptCnt: 2 }), ["flashEncryption"]);
  assert.deepEqual(await reasons({ cryptCnt: 7 }), ["flashEncryption"]);
});

test("loadImage: a wrong size or hash is refused", async () => {
  const data = releaseImage();
  await assert.rejects(loadImage(data, { ...pinFor(data), size: 5 }), /bytes/);
  await assert.rejects(loadImage(data, { ...pinFor(data), sha256: "0".repeat(64) }), /SHA-256/);
});

const planFor = async (dongle, { image = true, copyTaken = false, tick = false, img } = {}) =>
  plan({
    identity: await identify(dongle),
    image: image ? (img ?? (await imageOf())) : null,
    copyTaken,
    noWayBackTicked: tick,
  });

test("plan: a Solite dongle with the image's table repairs; reinstall needs a copy; install is refused", async () => {
  const p = await planFor(solite());
  assert.deepEqual(p.repair, { ok: true });
  assert.deepEqual(p.reinstall, { ok: false, reason: "needsCopy" });
  assert.deepEqual(p.install, { ok: false, reason: "isSolite" });
  assert.deepEqual((await planFor(solite(), { copyTaken: true })).reinstall, { ok: true });
});

test("plan: a Solite dongle with another table refuses repair", async () => {
  const old = soliteFlash({
    table: [
      ["nvs", 1, 2, 0x9000, 0x6000],
      ["otadata", 1, 0, 0xf000, 0x2000],
      ["phy_init", 1, 1, 0x11000, 0x1000],
      ["ota_0", 0, 0x10, 0x20000, 0x300000],
      ["ota_1", 0, 0x11, 0x320000, 0x300000],
      ["storage", 1, 0x81, 0x620000, 0x9e0000],
    ],
  });
  const p = await planFor(solite({}, old));
  assert.deepEqual(p.repair, { ok: false, reason: "tableDiffers" });
  assert.deepEqual(p.reinstall, { ok: false, reason: "needsCopy" });
});

test("plan: a repair whose image would reach storage is refused", async () => {
  const big = releaseImage("0.14.5", 0xa30000);
  const p = await planFor(solite(), { img: await loadImage(big, pinFor(big)) });
  assert.deepEqual(p.repair, { ok: false, reason: "imageOverStorage" });
});

test("plan: an empty or another-firmware dongle installs with a copy or a tick; repair is for Solite", async () => {
  for (const d of [
    new FakeDongle(),
    new FakeDongle({ flash: Object.assign(new Uint8Array(FLASH).fill(0xff), {}) }),
  ]) {
    assert.deepEqual((await planFor(d)).install, { ok: false, reason: "needsTick" });
    assert.deepEqual((await planFor(d, { tick: true })).install, { ok: true });
    assert.deepEqual((await planFor(d, { copyTaken: true })).install, { ok: true });
    assert.deepEqual((await planFor(d)).repair, { ok: false, reason: "notSolite" });
  }
});

test("plan: an unfit dongle refuses everything; a missing image refuses every write but not the copy", async () => {
  const p = await planFor(solite({ absDone: 16 }));
  for (const k of ["copy", "install", "repair", "reinstall", "restore"])
    assert.deepEqual(p[k], { ok: false, reason: "unfit" });
  const q = await planFor(solite(), { image: false, copyTaken: true });
  assert.deepEqual(
    [q.copy.ok, q.install.ok, q.repair.ok, q.reinstall.ok, q.restore.ok],
    [true, false, false, false, true],
  );
  assert.equal(q.repair.reason, "noImage");
});

test("copy: reads the whole flash, names it by MAC and date, and checks it", async () => {
  const d = solite();
  const c = await copy(d, new Date("2026-12-10T10:00:00Z"));
  assert.equal(c.name, "dongle-a0b1c2d3e4f5-2026-12-10.bin");
  assert.equal(c.mac, "a0b1c2d3e4f5");
  assert.equal(c.data.length, FLASH);
  assert.deepEqual(c.data, d.flash);
});

test("copy: a read the dongle's MD5 does not confirm fails, no file offered", async () => {
  await assert.rejects(copy(solite({ faults: { corruptRead: true } }), new Date()), /differs/);
  await assert.rejects(copy(solite({ faults: { readError: true } }), new Date()), /read error/);
});

test("repair: the image is written and storage is untouched", async () => {
  const d = solite();
  const home = d.flash.slice(0xa20000, 0xa21000);
  await repair(d, await imageOf());
  assert.deepEqual(d.log, ["write 0 3145728"]);
  assert.equal(d.resets, 1);
  assert.deepEqual(d.flash.slice(0xa20000, 0xa21000), home);
  assert.equal(parseAppDesc(d.flash.subarray(0x20000, 0x20070)).version, "0.14.5");
});

test("repair: refused on a table that differs, on another firmware, and without the image; nothing is written", async () => {
  const d = new FakeDongle();
  await assert.rejects(repair(d, await imageOf()), refusedWith("notSolite"));
  await assert.rejects(repair(solite(), null), refusedWith("noImage"));
  assert.deepEqual(d.log, []);
});

test("install: without a copy and without the tick it is refused; on a Solite dongle too", async () => {
  const d = new FakeDongle();
  await assert.rejects(install(d, await imageOf(), { copy: null }), refusedWith("needsTick"));
  const s = solite();
  await assert.rejects(
    install(s, await imageOf(), { copy: null }, { noWayBackTicked: true }),
    refusedWith("isSolite"),
  );
  assert.deepEqual([...d.log, ...s.log], []);
});

test("install: erases everything, writes the image, resets; a copy of another dongle does not count", async () => {
  const d = new FakeDongle();
  await assert.rejects(
    install(d, await imageOf(), {
      copy: { mac: "000000000000", name: "x", data: new Uint8Array(1) },
    }),
    refusedWith("needsTick"),
  );
  await install(d, await imageOf(), { copy: null }, { noWayBackTicked: true });
  assert.deepEqual(d.log, ["erase", "write 0 3145728"]);
  assert.equal(d.resets, 1);
  const c = new FakeDongle({ mac: "00:11:22:33:44:55" });
  await install(c, await imageOf(), {
    copy: { mac: "001122334455", name: "x", data: new Uint8Array(1) },
  });
  assert.equal(c.resets, 1);
});

test("install: an MD5 mismatch after the write fails and the dongle is not reset", async () => {
  const d = new FakeDongle({ faults: { md5Mismatch: true } });
  await assert.rejects(
    install(d, await imageOf(), { copy: null }, { noWayBackTicked: true }),
    /MD5/,
  );
  assert.equal(d.resets, 0);
});

test("reinstall: needs the copy, then the confirmation; then erases the home", async () => {
  const s = solite();
  const session = { copy: { mac: "a0b1c2d3e4f5", name: "x", data: new Uint8Array(1) } };
  await assert.rejects(
    reinstall(s, await imageOf(), { copy: null }, true),
    refusedWith("needsCopy"),
  );
  await assert.rejects(
    reinstall(s, await imageOf(), session, false),
    refusedWith("needsConfirmation"),
  );
  assert.deepEqual(s.log, []);
  await reinstall(s, await imageOf(), session, true);
  assert.deepEqual(s.log, ["erase", "write 0 3145728"]);
  assert.deepEqual(s.flash.slice(0xa20000, 0xa20010), new Uint8Array(16).fill(0xff));
});

test("restore: 16 MB minus one byte is refused; another dongle's MAC needs the confirmation", async () => {
  const d = solite();
  const file = soliteFlash({ version: "0.12.0" });
  await assert.rejects(
    restore(
      d,
      { name: "dongle-a0b1c2d3e4f5-2026-12-10.bin", data: file.subarray(0, FLASH - 1) },
      true,
    ),
    refusedWith("badSize"),
  );
  await assert.rejects(
    restore(d, { name: "dongle-max-112233445566-2026-12-10.bin", data: file }, false),
    refusedWith("otherDongle"),
  );
  await assert.rejects(
    restore(d, { name: "x.bin", data: new Uint8Array(FLASH).fill(0xff) }, true),
    refusedWith("uniform"),
  );
  assert.deepEqual(d.log, []);
  await restore(d, { name: "dongle-max-112233445566-2026-12-10.bin", data: file }, true);
  assert.deepEqual(d.log, [`write 0 ${FLASH}`]);
  assert.equal(d.resets, 1);
  await restore(d, { name: "dongle-a0b1c2d3e4f5-2026-12-10.bin", data: file }, false);
  await restore(d, { name: "from-somewhere.bin", data: file }, false);
});

test("restore: an unfit dongle is refused", async () => {
  await assert.rejects(
    restore(solite({ cryptCnt: 1 }), { name: "x", data: soliteFlash() }, true),
    refusedWith("unfit"),
  );
});

test("macOfFileName reads both names and nothing else", () => {
  assert.equal(macOfFileName("dongle-max-A0B1C2D3E4F5-2026-12-10.bin"), "a0b1c2d3e4f5");
  assert.equal(macOfFileName("/tmp/dongle-a0b1c2d3e4f5-2026-12-10 (1).bin"), "a0b1c2d3e4f5");
  assert.equal(macOfFileName("backup.bin"), null);
});
