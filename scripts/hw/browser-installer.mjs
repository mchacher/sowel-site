// Drives the BUILT installer page (dist/) in a real Chromium against a real dongle, through browser-bridge.mjs
// (spec 007, plan step 5, browser run). Chromium's port chooser needs a human, so a fake `navigator.serial` is injected.
//   node scripts/hw/browser-bridge.mjs --port <device> &     (one process holds the port)
//   node scripts/hw/browser-installer.mjs --out <dir> [--skip-copy] [--repair --yes-write]
// Steps: connect, identity, a 16 MB copy (download kept in <out>), then « Repair » (keeping the home) with --repair.
import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { existsSync, statSync, writeFileSync, appendFileSync } from "node:fs";
import { join, extname } from "node:path";
import { homedir } from "node:os";

const args = process.argv.slice(2);
const value = (n, d) => (args.indexOf(n) >= 0 ? args[args.indexOf(n) + 1] : d);
const flag = (n) => args.includes(n);
const out = value("--out");
if (!out) throw new Error("--out <dir> is required");
const bridge = value("--bridge", "ws://127.0.0.1:47213");
const doRepair = flag("--repair");
const doRestore = flag("--restore-same-copy");
const doRelease = flag("--release"); // read-only: connect, identify, then « Disconnect and restart the dongle »
if ((doRepair || doRestore) && !flag("--yes-write")) throw new Error("--repair needs --yes-write");
const shots = join(out, "shots-browser-run");
await mkdir(shots, { recursive: true });

const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".bin": "application/octet-stream",
  ".woff2": "font/woff2",
};
const dist = join(process.cwd(), "dist");
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let f = join(dist, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  try {
    const data = await readFile(f);
    res.writeHead(200, { "content-type": types[extname(f)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404).end("not found");
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://localhost:${server.address().port}`;

const fakeSerial = (url) => {
  class BridgePort extends EventTarget {
    constructor() {
      super();
      this.readable = null;
      this.writable = null;
      this.ws = null;
      this.pending = new Map();
      this.seq = 0;
    }
    call(m) {
      return new Promise((res, rej) => {
        const id = ++this.seq;
        this.pending.set(id, { res, rej });
        this.ws.send(JSON.stringify({ ...m, id }));
      });
    }
    async open({ baudRate }) {
      if (this.readable) throw new DOMException("already open", "InvalidStateError");
      const ws = new WebSocket(url);
      ws.binaryType = "arraybuffer";
      let ctl;
      this.ws = ws;
      this.readable = new ReadableStream({ start: (c) => (ctl = c), cancel: () => {} });
      ws.onmessage = (ev) => {
        if (typeof ev.data === "string") {
          const m = JSON.parse(ev.data);
          const w = this.pending.get(m.id);
          this.pending.delete(m.id);
          if (w) m.ok ? w.res() : w.rej(new Error(m.error));
        } else ctl.enqueue(new Uint8Array(ev.data));
      };
      await new Promise((res, rej) => {
        ws.onopen = res;
        ws.onerror = () => rej(new Error("bridge unreachable"));
      });
      this.writable = new WritableStream({ write: (chunk) => this.ws.send(chunk) });
      await this.call({ op: "open", baudRate });
    }
    async close() {
      await this.call({ op: "close" });
      this.ws.close();
      this.ws = null;
      this.readable = null;
      this.writable = null;
    }
    getInfo() {
      return { usbVendorId: 0x10c4, usbProductId: 0xea60 };
    }
    async setSignals(s) {
      await this.call({
        op: "signals",
        dtr: s.dataTerminalReady,
        rts: s.requestToSend,
        brk: s.break,
      });
    }
    async forget() {}
  }
  const serial = new EventTarget();
  serial.requestPort = async () => new BridgePort();
  serial.getPorts = async () => [];
  Object.defineProperty(navigator, "serial", { value: serial, configurable: true });
};

// `showSaveFilePicker` (R6): the file the page writes goes to <out>, in chunks through an exposed function.
const fakePicker = () => {
  window.showSaveFilePicker = async ({ suggestedName }) => ({
    createWritable: async () => {
      let first = true;
      return {
        write: async (data) => {
          const bytes = new Uint8Array(data.buffer ?? data, data.byteOffset ?? 0, data.byteLength);
          for (let at = 0; at < bytes.length; at += 1 << 20) {
            let bin = "";
            for (const b of bytes.subarray(at, at + (1 << 20))) bin += String.fromCharCode(b);
            await window.__saveChunk(suggestedName, btoa(bin), first);
            first = false;
          }
        },
        close: async () => {},
        abort: async () => {},
      };
    },
  });
};

const t0 = Date.now();
const log = (m) => console.log(`[${((Date.now() - t0) / 1000).toFixed(0).padStart(4)} s] ${m}`);
const exe = join(
  homedir(),
  "Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
);
const browser = await chromium.launch({ executablePath: exe, headless: true });
let n = 0;
let page;
const shot = async (name) =>
  page.screenshot({
    path: join(shots, `${String(++n).padStart(2, "0")}-${name}.png`),
    fullPage: true,
  });
let code = 0;
try {
  const ctx = await browser.newContext({
    bypassCSP: true, // the page CSP (connect-src self) would block the test bridge socket
    viewport: { width: 1100, height: 1500 },
  });
  page = await ctx.newPage();
  page.on("pageerror", (e) => log(`pageerror: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && log(`console.error: ${m.text()}`));
  let savedAs = null;
  await page.exposeFunction("__saveChunk", (name, b64, first) => {
    savedAs = join(out, name);
    if (first) writeFileSync(savedAs, "");
    appendFileSync(savedAs, Buffer.from(b64, "base64"));
  });
  await page.addInitScript(fakeSerial, bridge);
  await page.addInitScript(fakePicker);
  await page.goto(`${base}/en/solite/install/`);
  await page
    .locator("[data-release]")
    .filter({ hasText: /is checked/ })
    .waitFor({ timeout: 60000 })
    .catch(() => {});
  log(`release line: ${await page.locator("[data-release]").textContent()}`);
  await shot("loaded");

  await page.getByRole("button", { name: "Connect the dongle" }).click();
  await page.locator("[data-verdict]").filter({ hasText: /\S/ }).waitFor({ timeout: 90000 });
  const facts = await page.locator("[data-found] dd").allTextContents();
  log(
    `identity: ${facts.join(" | ")}; verdict: ${await page.locator("[data-verdict]").textContent()}`,
  );
  await shot("identified");

  if (doRelease) {
    await page.getByRole("button", { name: "Disconnect and restart the dongle" }).click();
    await page
      .locator("[data-connect-status]")
      .filter({ hasText: /runs again/ })
      .waitFor({ timeout: 30000 });
    log(`release: ${await page.locator("[data-connect-status]").textContent()}`);
    await shot("released");
  } else if (!flag("--skip-copy")) {
    const copyBtn = page.getByRole("button", { name: "Save a copy (16 MB)" });
    await copyBtn.waitFor({ state: "visible" });
    await copyBtn.click();
    log("copy started (the save dialog is the mock: it writes to --out)");
    await shot("copy-started");
    const tick = setInterval(
      async () =>
        log(
          `progress: ${await page
            .locator("[data-step]")
            .textContent()
            .catch(() => "?")}`,
        ),
      15000,
    );
    await page
      .locator("[data-copy-status]")
      .filter({ hasText: /Copy saved|not saved|could not/ })
      .waitFor({ timeout: 600000 });
    clearInterval(tick);
    log(`copy status: ${await page.locator("[data-copy-status]").textContent()}`);
    if (!savedAs || statSync(savedAs).size !== 16777216)
      throw new Error("the saved copy is not 16 MB");
    log(`copy written by the page: ${savedAs} (${statSync(savedAs).size} bytes)`);
    await shot("copy-done");
  }

  if (doRestore) {
    // « Put the copy back » with the copy just taken: it writes back exactly what was read (never Install or Reinstall).
    await page.locator("[data-file]").setInputFiles(savedAs);
    const btn = page.getByRole("button", { name: "Put the copy back" });
    log(
      `restore enabled: ${await btn.isEnabled()}; why: ${await page.locator('[data-action="restore"] [data-why]').textContent()}`,
    );
    await btn.click();
    log("restore started");
    let checkAt = null;
    const poll = setInterval(async () => {
      const text =
        (await page
          .locator("[data-step]")
          .textContent()
          .catch(() => "")) ?? "";
      if (checkAt === null && /Checking, \d+ %/.test(text) && !/Checking the copy/.test(text)) {
        checkAt = Date.now();
        log(`step after the last block: ${text}`);
      }
    }, 500);
    await page.locator("[data-result]").waitFor({ state: "visible", timeout: 900000 });
    clearInterval(poll);
    log(
      `time from the check step to the result: ${checkAt ? ((Date.now() - checkAt) / 1000).toFixed(1) + " s" : "check step not seen"}`,
    );
    const state = await page.locator("[data-result]").getAttribute("data-state");
    log(`result (${state}): ${await page.locator("[data-result-title]").textContent()}`);
    if (state !== "ok") code = 2;
    await shot("restore-result");
    // connect again and identify
    await page.getByRole("button", { name: "Connect the dongle" }).click();
    await page
      .locator("[data-connect-status]")
      .filter({ hasText: /connected/i })
      .waitFor({ timeout: 90000 });
    log(`identify again: ${(await page.locator("[data-found] dd").allTextContents()).join(" | ")}`);
  }

  if (doRepair) {
    const repairBtn = page.getByRole("button", { name: "Repair", exact: true });
    log(
      `repair enabled: ${await repairBtn.isEnabled()}; why: ${await page.locator('[data-action="repair"] [data-why]').textContent()}`,
    );
    await shot("before-repair");
    await repairBtn.click();
    log("repair started");
    await page.locator("[data-result]").waitFor({ state: "visible", timeout: 600000 });
    const title = await page.locator("[data-result-title]").textContent();
    const state = await page.locator("[data-result]").getAttribute("data-state");
    log(
      `details block: ${(await page.locator("[data-details-log]").textContent()).length} characters, open: ${await page.locator("[data-details]").evaluate((d) => d.open)}`,
    );
    log(`result (${state}): ${title} / ${await page.locator("[data-result-body]").textContent()}`);
    await shot("repair-result");
    if (state !== "ok") code = 2;
  }
} catch (e) {
  log(`FAILED: ${e.message}`);
  if (page) await shot("failure").catch(() => {});
  code = 1;
} finally {
  await browser.close();
  server.close();
}
process.exit(code);
