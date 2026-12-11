// A WebSocket bridge to one real serial port, so a Chromium driven by Playwright can use a fake `navigator.serial`
// without the port chooser (spec 007, plan step 5, browser run). Not in CI.
//   node scripts/hw/browser-bridge.mjs --port /dev/cu.usbserial-20130 [--listen 47213]
// Text frames (JSON) are control messages: {id, op: "open", baudRate} | {id, op: "close"} |
// {id, op: "signals", dtr, rts, brk}; each is answered {id, ok, error?}. Binary frames are bytes, both ways.
import { SerialPort } from "serialport";
import { WebSocketServer } from "ws";

const args = process.argv.slice(2);
const value = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const path = value("--port");
if (!path) {
  console.error("bridge: --port <device> is required");
  process.exit(1);
}
const listen = Number(value("--listen") ?? 47213);

const wss = new WebSocketServer({ host: "127.0.0.1", port: listen });
console.log(`bridge: listening on ws://127.0.0.1:${listen} for ${path}`);

let sp = null;
let up = 0,
  down = 0;
setInterval(
  () => up + down && console.log(`bridge: to dongle ${up} B, from dongle ${down} B`),
  5000,
).unref();
const signals = { dtr: false, rts: false, brk: false };
const p = (fn) => new Promise((res, rej) => fn((e) => (e ? rej(e) : res())));

wss.on("connection", (ws) => {
  let queue = Promise.resolve();
  const reply = (m) => ws.readyState === 1 && ws.send(JSON.stringify(m));
  const handle = async (data, isBinary) => {
    if (isBinary) {
      if (!sp?.isOpen) throw new Error("port not open");
      up += data.length;
      await p((cb) => sp.write(Buffer.from(data), cb));
      await p((cb) => sp.drain(cb));
      return;
    }
    const m = JSON.parse(data.toString());
    try {
      if (m.op === "open") {
        const port = new SerialPort({ path, baudRate: m.baudRate, autoOpen: false });
        await p((cb) => port.open(cb));
        await p((cb) => port.set(signals, cb));
        port.on(
          "data",
          (d) => ((down += d.length), 0) || (ws.readyState === 1 && ws.send(d, { binary: true })),
        );
        port.on("error", (e) => console.error("bridge: port error", e.message));
        sp = port;
      } else if (m.op === "close") {
        const port = sp;
        sp = null;
        if (port?.isOpen) await p((cb) => port.close(cb));
      } else if (m.op === "signals") {
        for (const k of ["dtr", "rts", "brk"]) if (m[k] !== undefined) signals[k] = m[k];
        if (sp?.isOpen) await p((cb) => sp.set(signals, cb));
      }
      reply({ id: m.id, ok: true });
    } catch (e) {
      reply({ id: m.id, ok: false, error: e.message });
    }
  };
  ws.on("message", (data, isBinary) => {
    // One at a time, in order: a reset sequence depends on it.
    queue = queue
      .then(() => handle(data, isBinary))
      .catch((e) => console.error("bridge:", e.message));
  });
  ws.on("close", async () => {
    await queue;
    const port = sp;
    sp = null;
    if (port?.isOpen) await p((cb) => port.close(cb)).catch(() => {});
  });
});

const stop = () => wss.close(() => process.exit(0));
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
