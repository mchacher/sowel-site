// Runs the installer's own logic (src/lib/solite-flash) in Node against a real dongle, through a Web Serial shim over
// the `serialport` package (spec 007, plan step 5). Not in CI: `npm run hw:dongle -- --port <device> <flags>`.
//
//   --identify                 read only: chip, revision, MAC, flash, firmware, guards
//   --copy <out>               read only: the whole 16 MB, checked, saved to <out> (a folder, or a file name)
//   --with-copy <file>         take a fresh copy into <file> in the same connection first (for --reinstall, --restore; R7b)
//   --repair                   write the release image, keeping the home            (needs --yes-write)
//   --reinstall                erase everything, write the release image             (needs --yes-write, a copy)
//   --restore <file>           write a 16 MB copy over the whole flash               (needs --yes-write)
//   --confirm-other-mac        let --restore write a copy named after another dongle
//   --image <file>             the release image (default: public/solite/<version>/solite-<version>-flash.bin)
//   --no-boot-check            skip the serial log check after a write
// Flags run in the order above; every run ends by resetting the dongle into its application.
import { readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SerialPort } from "serialport";
import { EsptoolDongle } from "../../src/lib/solite-flash/esptool-dongle.ts";
import { identify } from "../../src/lib/solite-flash/identify.ts";
import { loadImage } from "../../src/lib/solite-flash/image.ts";
import {
  copy,
  install,
  repair,
  reinstall,
  restore,
  Refused,
  commitCopy,
  newConnection,
  newSession,
} from "../../src/lib/solite-flash/actions.ts";

// esptool-js prints its transport trace lines on the console; they are noise here.
const log = console.log;
console.log = (...a) =>
  typeof a[0] === "string" && a[0].startsWith("TRACE") ? undefined : log(...a);

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const value = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const die = (m) => {
  console.error(`dongle: ${m}`);
  process.exit(1);
};

const port = value("--port") ?? die("--port <device> is required");
const writes = flag("--repair") || flag("--reinstall") || value("--restore");
if (writes && !flag("--yes-write")) die("a write flag needs --yes-write");
if (!flag("--identify") && !value("--copy") && !writes)
  die("nothing to do: --identify, --copy <out>, --repair, --reinstall or --restore <file>");

/** The Web Serial surface esptool-js's Transport uses, over a serialport. */
class NodeSerialPort {
  constructor(path) {
    this.path = path;
    this.readable = null;
    this.writable = null;
    this.sp = null;
    this.signals = { dtr: false, rts: false, brk: false };
  }
  async open({ baudRate }) {
    const sp = new SerialPort({ path: this.path, baudRate, autoOpen: false });
    await new Promise((res, rej) => sp.open((e) => (e ? rej(e) : res())));
    await new Promise((res, rej) => sp.set(this.signals, (e) => (e ? rej(e) : res())));
    this.sp = sp;
    this.readable = new ReadableStream({
      start(c) {
        sp.on("data", (d) => c.enqueue(new Uint8Array(d)));
        sp.on("error", (e) => c.error(e));
      },
      cancel() {},
    });
    this.writable = new WritableStream({
      write: (chunk) =>
        new Promise((res, rej) =>
          sp.write(Buffer.from(chunk), (e) =>
            e ? rej(e) : sp.drain((e2) => (e2 ? rej(e2) : res())),
          ),
        ),
    });
  }
  async close() {
    const sp = this.sp;
    this.readable = null;
    this.writable = null;
    this.sp = null;
    if (sp?.isOpen) await new Promise((res) => sp.close(() => res()));
  }
  getInfo() {
    return {};
  }
  async setSignals(s) {
    if (s.dataTerminalReady !== undefined) this.signals.dtr = s.dataTerminalReady;
    if (s.requestToSend !== undefined) this.signals.rts = s.requestToSend;
    if (s.break !== undefined) this.signals.brk = s.break;
    if (this.sp)
      await new Promise((res, rej) => this.sp.set(this.signals, (e) => (e ? rej(e) : res())));
  }
  async setBaudRate(baudRate) {
    await new Promise((res, rej) => this.sp.update({ baudRate }, (e) => (e ? rej(e) : res())));
  }
}

let lastLine = "";
const progress = (step, fraction) => {
  const line = `${step} ${Math.round(fraction * 100)}%`;
  if (line === lastLine) return;
  lastLine = line;
  process.stdout.write(`\r  ${line}   `);
  if (fraction >= 1) process.stdout.write("\n");
};

async function connect() {
  return EsptoolDongle.connect(new NodeSerialPort(port));
}

/** Reads the serial log after a reset, up to `seconds`, until Solite's start lines show. Returns { ok, log }. */
async function bootCheck(version, seconds = 40) {
  const sp = new SerialPort({ path: port, baudRate: 115200, autoOpen: false });
  await new Promise((res, rej) => sp.open((e) => (e ? rej(e) : res())));
  let log = "";
  sp.on("data", (d) => (log += d.toString("latin1")));
  // The reset esptool does through the USB bridge: RTS pulls EN low, DTR keeps GPIO0 high.
  await new Promise((r) => sp.set({ dtr: false, rts: true }, r));
  await new Promise((r) => setTimeout(r, 150));
  await new Promise((r) => sp.set({ dtr: false, rts: false }, r));
  const wanted = [`solite ${version}`, "memory: internal", "storage: /data, "];
  const bad = /Guru Meditation Error|abort\(\) was called|panicked at|stack overflow in task/;
  const t0 = Date.now();
  let ok = false;
  while (Date.now() - t0 < seconds * 1000) {
    await new Promise((r) => setTimeout(r, 500));
    if (bad.test(log)) break;
    if (wanted.every((w) => log.includes(w))) {
      ok = true;
      await new Promise((r) => setTimeout(r, 3000)); // a reset after the banner would show as `rst:`
      const after = log.slice(log.indexOf(`solite ${version}`));
      if (/rst:/.test(after.split("\n").slice(1).join("\n"))) ok = false;
      break;
    }
  }
  await new Promise((r) => sp.close(() => r()));
  return { ok, log };
}

function describe(id) {
  const fw = id.firmware;
  console.log(`chip: ${id.chip}, revision v${id.revision.major}.${id.revision.minor}`);
  console.log(`mac: ${id.mac}`);
  console.log(`flash: ${id.flashBytes / 1048576} MB`);
  console.log(`secure boot: ${id.secureBoot ? "ON" : "off"}`);
  console.log(`flash encryption: ${id.flashEncryption ? "ON" : "off"}`);
  console.log(`fit: ${id.unfit.length ? "NO, " + id.unfit.join(", ") : "yes"}`);
  console.log(
    `runs: ${fw.kind === "solite" ? `Solite ${fw.version} (slot ota_${fw.slot})` : fw.kind === "other" ? "Another firmware" : "Empty"}`,
  );
}

const pin = JSON.parse(readFileSync(join(root, "solite-release.json"), "utf8"));
async function release() {
  const file = value("--image") ?? join(root, "public/solite", pin.version, pin.files[0].name);
  return loadImage(new Uint8Array(readFileSync(file)), {
    version: pin.version,
    sha256: pin.files[0].sha256,
    size: pin.files[0].size,
  });
}

const session = newSession();
let failed = false;

async function afterWrite(label, expectSolite) {
  if (flag("--no-boot-check") || !expectSolite) {
    console.log(`${label}: boot check skipped`);
    return;
  }
  console.log(`${label}: boot check (serial log, up to 40 s)...`);
  const r = await bootCheck(pin.version);
  console.log(`${label}: boot check ${r.ok ? "PASS" : "FAIL"}`);
  if (!r.ok) {
    failed = true;
    console.log(r.log.split("\n").slice(-25).join("\n"));
  }
}

/** Reads a copy of the connected dongle and writes it to `out` (a file or a folder); it counts (R7) once on disk. */
async function takeCopy(d, out) {
  newConnection(session);
  const c = await copy(d, new Date(), session, progress);
  let target = out;
  try {
    if (statSync(out).isDirectory()) target = join(out, c.name);
  } catch {
    mkdirSync(dirname(out), { recursive: true });
  }
  if (target.startsWith(root)) die("the copy may hold credentials: save it outside the repository");
  writeFileSync(target, c.data, { mode: 0o600 });
  commitCopy(session, c);
  console.log(`copy saved: ${target} (${c.data.length} bytes)`);
}

async function step(label, fn) {
  console.log(`== ${label}`);
  const dongle = await connect();
  try {
    await fn(dongle);
  } catch (e) {
    failed = true;
    console.error(
      `${label}: ${e instanceof Refused ? "REFUSED " + e.reason : e instanceof Error ? e.message : e}`,
    );
    throw e;
  } finally {
    // After a write the actions reset the dongle already; a read-only step resets it into its application here.
    try {
      await dongle.close();
    } catch {}
  }
}

try {
  if (flag("--identify")) {
    await step("identify", async (d) => {
      describe(await identify(d));
      await d.reset();
    });
  }
  if (value("--copy")) {
    await step("copy", async (d) => {
      await takeCopy(d, value("--copy"));
      await d.reset();
    });
  }
  if (flag("--repair")) {
    const image = await release();
    await step("repair, keeping the home", async (d) => {
      const before = await identify(d);
      describe(before);
      await repair(d, image, session, { onProgress: progress });
    });
    await afterWrite("repair", true);
    await step("identify", async (d) => {
      describe(await identify(d));
      await d.reset();
    });
  }
  if (flag("--reinstall")) {
    const image = await release();
    await step("reinstall, erasing the home", async (d) => {
      if (value("--with-copy")) await takeCopy(d, value("--with-copy")); // R7b: a fresh copy, in this connection
      await reinstall(d, image, session, true, { onProgress: progress });
    });
    await afterWrite("reinstall", true);
  }
  if (value("--restore")) {
    const file = value("--restore");
    await step("restore a copy", async (d) => {
      if (value("--with-copy")) await takeCopy(d, value("--with-copy")); // R7b
      await restore(
        d,
        { name: file, data: new Uint8Array(readFileSync(file)) },
        session,
        flag("--confirm-other-mac"),
        { onProgress: progress },
      );
    });
    await afterWrite("restore", false);
    await step("identify", async (d) => {
      describe(await identify(d));
      await d.reset();
    });
  }
} catch {
  failed = true;
}
process.exit(failed ? 1 : 0);
