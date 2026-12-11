// Wires the installer's buttons (spec 007) to the flasher's logic and renders `plan()`'s answer. The words come from
// the JSON the component embeds; nothing here is text a visitor reads, except what it takes from that JSON.
import { EsptoolDongle } from "../lib/solite-flash/esptool-dongle.ts";
import { identify } from "../lib/solite-flash/identify.ts";
import type { Identity, UnfitReason } from "../lib/solite-flash/identify.ts";
import { loadImage } from "../lib/solite-flash/image.ts";
import type { ReleaseImage } from "../lib/solite-flash/image.ts";
import { plan } from "../lib/solite-flash/plan.ts";
import type { Refusal } from "../lib/solite-flash/plan.ts";
import { FLASH_BYTES } from "../lib/solite-flash/partitions.ts";
import { Refused, commitCopy, copy, copyFileName, copyTakenFor, install, macOfFileName, newConnection, newSession, reinstall, repair, restore } from "../lib/solite-flash/actions.ts";
import type { Copy, RestoreRefusal, Session, Step } from "../lib/solite-flash/actions.ts";
import { Watchdog } from "../lib/solite-flash/watchdog.ts";
import type { SoliteInstallerPage } from "../content/types.ts";

type Action = "install" | "repair" | "reinstall" | "restore";

class CopyNotSaved extends Error {}
class Stalled extends Error {}

/** What a running job gets: whether it is still the page's current run (S8), and its progress. */
interface Ctx {
  current(): boolean;
  progress(step: Step, fraction: number): void;
}

export function init(): void {
  const root = document.querySelector<HTMLElement>("[data-installer]");
  if (!root) return;
  // R1: without Web Serial the « this browser cannot » block stays, and nothing else is active.
  if (!("serial" in navigator)) return;
  const t = JSON.parse(root.querySelector("[data-installer-copy]")!.textContent!) as SoliteInstallerPage;
  const $ = <E extends HTMLElement>(sel: string) => root.querySelector<E>(sel)!;
  const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "");

  root.querySelector<HTMLElement>("[data-no-serial]")!.hidden = true;
  $("[data-wizard]").hidden = false;

  const version = root.dataset.version!;
  let image: ReleaseImage | null = null;
  let dongle: EsptoolDongle | null = null;
  let identity: Identity | null = null;
  const session: Session = newSession();
  let currentPort: SerialPort | null = null;
  let logText = "";
  let abortRun: ((e: Error) => void) | null = null;
  const wd = new Watchdog();
  let gen = 0; // S8: a job whose run was interrupted is no longer current and acts on nothing
  let pending: Copy | null = null; // a copy read and checked, waiting for « I have saved the file » (no save dialog)
  const hasPicker = "showSaveFilePicker" in window;
  let busy = false;
  let restoreFile: { name: string; data: Uint8Array } | null = null;
  let restoreRefusal: RestoreRefusal | null = null;
  // What the state chips of the steps say (text, never colour alone).
  let connectFailed = false;
  let lastResult: "ok" | "failed" | null = null;
  let lastStep: Step | null = null;
  let runKind: "connect" | "copy" | "write" = "connect";
  let action: Action | null = null;

  const el = {
    release: $("[data-release]"),
    connect: $<HTMLButtonElement>("[data-connect]"),
    connectStatus: $("[data-connect-status]"),
    releaseBtn: $<HTMLButtonElement>("[data-release-dongle]"),
    found: $("[data-found]"),
    verdict: $("[data-verdict]"),
    copyStep: $("[data-copy-step]"),
    copyBtn: $<HTMLButtonElement>("[data-copy]"),
    copyStatus: $("[data-copy-status]"),
    act: $("[data-act]"),
    progress: $("[data-progress]"),
    bar: $<HTMLProgressElement>("progress"),
    step: $("[data-step]"),
    bytes: $("[data-bytes]"),
    result: $("[data-result]"),
    file: $<HTMLInputElement>("[data-file]"),
    other: $("[data-other]"),
    details: $("[data-details]"),
    savedRow: $("[data-saved-row]"),
    repairNote: $("[data-repair-note]"),
    detailsLog: $("[data-details-log]"),
  };
  const tick = (name: string) => $<HTMLInputElement>(`[data-tick="${name}"]`);

  // The release's image, checked against the hash the site pinned (R14).
  el.release.textContent = fill(t.release.checking, { version });
  (async () => {
    try {
      const res = await fetch(root.dataset.imageUrl!);
      if (!res.ok) throw new Error(String(res.status));
      const data = new Uint8Array(await res.arrayBuffer());
      image = await loadImage(data, { version, sha256: root.dataset.sha256!, size: Number(root.dataset.size) });
      el.release.textContent = fill(t.release.ok, { version });
    } catch (e) {
      const mismatch = e instanceof Error && /SHA-256|bytes/.test(e.message);
      el.release.textContent = mismatch ? t.release.failed : t.release.fetchFailed;
    }
    render();
  })();

  const refusalText = (r: Refusal | RestoreRefusal): string => t.refusals[r];

  type Status = keyof SoliteInstallerPage["status"];
  function setChip(panel: string, status: Status): void {
    const chip = $(`[data-panel="${panel}"] [data-chip]`);
    chip.dataset.status = status;
    chip.textContent = t.status[status];
  }

  /** The state of each step, from what the page knows: the same facts that show or hide the step's body. */
  function chips(fit: boolean): void {
    const copying = busy && (runKind === "copy" || lastStep === "read" || lastStep === "verify");
    const writing = busy && runKind === "write" && !copying;
    setChip("connect", busy && runKind === "connect" ? "running" : dongle !== null ? "done" : connectFailed ? "failed" : "ready");
    setChip("found", busy && runKind === "connect" ? "running" : identity === null ? "waiting" : fit ? "done" : "failed");
    setChip("copy", copying ? "running" : copyTaken() ? "done" : fit ? "ready" : "waiting");
    setChip("act", writing ? "running" : lastResult === "ok" ? "done" : lastResult === "failed" ? "failed" : fit ? "ready" : "waiting");
  }

  function render(): void {
    tick("repairCopy").disabled = !hasPicker;
    el.repairNote.textContent = hasPicker ? "" : t.act.repair.noPicker;
    el.connect.disabled = busy || dongle !== null;
    el.releaseBtn.disabled = busy || dongle === null;
    const fit = identity !== null && identity.unfit.length === 0;
    el.found.hidden = identity === null;
    el.copyStep.hidden = !fit;
    el.act.hidden = !fit;
    chips(fit);
    if (!identity) return;

    const fw = identity.firmware;
    const p = plan({
      identity,
      image,
      copyTaken: copyTaken(),
    });
    el.other.hidden = !(restoreFile && needsOtherConfirm());
    el.copyBtn.disabled = busy || !p.copy.ok;
    const view: Record<Action, boolean> = { install: fw.kind !== "solite", repair: fw.kind === "solite", reinstall: fw.kind === "solite", restore: true };
    for (const name of Object.keys(view) as Action[]) {
      const panel = $(`[data-action="${name}"]`);
      panel.hidden = !view[name];
      const btn = panel.querySelector<HTMLButtonElement>("[data-run]")!;
      const why = panel.querySelector<HTMLElement>("[data-why]")!;
      let refusal: Refusal | RestoreRefusal | null = null;
      if (name === "restore") {
        refusal = !p.restore.ok ? p.restore.reason : restoreFile ? restoreRefusal : null;
        btn.disabled = busy || !restoreFile || refusal !== null;
        if (restoreFile && !refusal && needsOtherConfirm() && !tick("otherDongle").checked) {
          refusal = "otherDongle";
          btn.disabled = true;
        }
      } else {
        const a = p[name];
        let ok = a.ok;
        if (!a.ok) refusal = a.reason;
        // « Repair » may start with a copy: it then does not need one taken already.
        if (name === "reinstall" && ok && !tick("reinstallConfirm").checked) {
          ok = false;
          refusal = "needsConfirmation";
        }
        btn.disabled = busy || !ok;
      }
      why.textContent = refusal ? refusalText(refusal) : "";
    }
  }

  function copyTaken(): boolean {
    return identity !== null && copyTakenFor(identity, session);
  }

  function needsOtherConfirm(): boolean {
    const named = restoreFile ? macOfFileName(restoreFile.name) : null;
    return named !== null && identity !== null && named !== identity.mac.replace(/:/g, "");
  }

  function showProgress(step: Step, fraction: number): void {
    wd.touch(step);
    const n = Math.round(Math.min(1, Math.max(0, fraction)) * 100);
    lastStep = step;
    el.progress.hidden = false;
    el.bar.value = n;
    el.step.textContent = fill(t.progress.percent, { step: t.progress[step], n: String(n) });
    // The bytes of the flash a step moves: the whole flash for a read, the image (or the copy put back) for a write.
    const total = step === "read" || step === "verify" ? FLASH_BYTES : step === "write" || step === "check" ? (action === "restore" ? restoreFile?.data.length : image?.data.length) : undefined;
    const mb = (b: number) => (b / 1048576).toFixed(1);
    el.bytes.textContent = total ? fill(t.progress.bytes, { done: mb(total * (n / 100)), total: mb(total) }) : "";
  }

  function guard(e: BeforeUnloadEvent): void {
    e.preventDefault();
    e.returnValue = "";
  }

  function showLog(): void {
    el.details.hidden = logText === "";
    el.detailsLog.textContent = logText;
  }

  function addLog(line: string): void {
    // Serial traffic text from esptool-js, no secret in it; bounded to the last 20 000 characters.
    logText = `${logText}${line}\n`.slice(-20_000);
  }

  // R17: the watchdog (watchdog.ts) stops an action whose progress does not move; a stall or a loss of the dongle
  // ends the run and makes its job not current, so what it still does later is ignored.
  async function run(job: (ctx: Ctx) => Promise<void>, writes: boolean, watch = true): Promise<void> {
    const my = ++gen;
    const ctx: Ctx = { current: () => my === gen, progress: (step, f) => ctx.current() && showProgress(step, f) };
    busy = true;
    runKind = writes ? "write" : watch ? "copy" : "connect";
    lastStep = null;
    lastResult = null;
    wd.touch("identify");
    el.result.hidden = true;
    if (writes) window.addEventListener("beforeunload", guard);
    render();
    let timer: ReturnType<typeof setInterval> | undefined;
    const interrupt = new Promise<never>((_, reject) => {
      abortRun = reject;
      if (watch)
        timer = setInterval(() => {
          const limit = wd.stalled();
          if (limit !== null) reject(new Stalled(fill(t.done.stalled, { n: String(Math.round(limit / 1000)) })));
        }, 1000);
    });
    const work = job(ctx);
    work.catch(() => {}); // a job left behind by a stall must not raise later
    try {
      await Promise.race([work, interrupt]);
    } catch (e) {
      gen++; // the job is abandoned: it is not current any more
      throw e;
    } finally {
      clearInterval(timer);
      abortRun = null;
      if (writes) window.removeEventListener("beforeunload", guard);
      busy = false;
      el.progress.hidden = true;
      showLog();
    }
  }

  function showResult(kind: "ok" | "failed", title: string, body: string, again = false): void {
    el.result.hidden = false;
    el.result.dataset.state = kind;
    lastResult = kind;
    $("[data-result-title]").textContent = title;
    $("[data-result-body]").textContent = body;
    const a = $("[data-result-again]");
    a.hidden = !again;
    a.textContent = again ? t.done.again : "";
    $<HTMLAnchorElement>("[data-result-next]").hidden = kind === "failed";
  }

  /** R19: a best-effort reset raced against 1 s; errors ignored (the port may be gone). */
  async function restartQuickly(d: EsptoolDongle | null): Promise<void> {
    if (!d) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<void>((resolve) => (timer = setTimeout(resolve, 1000)));
    try {
      await Promise.race([d.reset().catch(() => {}), late]);
    } catch {
      // ignored
    } finally {
      clearTimeout(timer);
    }
  }

  /** Closes the dongle the caller was given; does nothing when the page has moved on to another one (S8). */
  async function closeDongle(d: EsptoolDongle | null = dongle): Promise<void> {
    if (d !== dongle) return;
    try {
      // R19: a dongle left in download mode does not run Solite; restart it, best effort, within 1 s.
      await restartQuickly(d);
      await d?.close();
    } catch {
      // the port is gone already
    }
    if (d !== dongle) return;
    dongle = null;
    currentPort = null;
    identity = null;
    el.connectStatus.textContent = "";
    el.copyStatus.textContent = "";
    clearConsents();
    render();
  }

  /** R18: no tick, no confirmation and no chosen file outlives the dongle it was given for. */
  function clearConsents(): void {
    for (const name of ["reinstallConfirm", "otherDongle"]) tick(name).checked = false;
    tick("repairCopy").checked = hasPicker;
    tick("saved").checked = false;
    el.savedRow.hidden = true;
    pending = null;
    restoreFile = null;
    restoreRefusal = null;
    el.file.value = "";
  }

  interface SaveHandle {
    createWritable(): Promise<{ write(d: BufferSource): Promise<void>; close(): Promise<void>; abort(): Promise<void> }>;
  }

  /**
   * R6, R7: the save dialog opens first (it needs the click that started this; its time is the visitor's, the
   * watchdog waits), then the dongle is read and checked, then the file is written; the copy counts only once
   * `close()` has resolved. A cancel or an error leaves it not taken. A browser without the dialog downloads the file
   * and counts the copy once « I have saved the file » is ticked (the read and its check were done either way).
   */
  async function saveCopy(ctx: Ctx, d: EsptoolDongle): Promise<void> {
    const picker = (window as unknown as { showSaveFilePicker?: (o: object) => Promise<SaveHandle> }).showSaveFilePicker;
    const now = new Date();
    let handle: SaveHandle | null = null;
    if (picker) {
      wd.touch("choose");
      try {
        handle = await picker({ suggestedName: copyFileName(d.mac, now), types: [{ description: "Dongle copy", accept: { "application/octet-stream": [".bin"] } }] });
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") throw new CopyNotSaved(t.copy.notSaved);
        throw new CopyNotSaved(fill(t.copy.saveFailed, { error: e instanceof Error ? e.message : String(e) }));
      } finally {
        wd.touch("identify");
      }
    }
    const c = await copy(d, now, session, ctx.progress);
    if (!ctx.current()) return;
    if (!handle) {
      pending = c;
      const url = URL.createObjectURL(new Blob([c.data as BlobPart], { type: "application/octet-stream" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = c.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      el.savedRow.hidden = false;
      el.copyStatus.textContent = `${fill(t.copy.done, { name: c.name })} ${t.copy.noPicker}`;
      return;
    }
    const writable = await handle.createWritable().catch((e: unknown) => {
      throw new CopyNotSaved(fill(t.copy.saveFailed, { error: e instanceof Error ? e.message : String(e) }));
    });
    try {
      await writable.write(c.data as BufferSource);
      await writable.close();
    } catch (e) {
      await writable.abort().catch(() => {});
      throw new CopyNotSaved(fill(t.copy.saveFailed, { error: e instanceof Error ? e.message : String(e) }));
    }
    if (!ctx.current()) return;
    commitCopy(session, c);
    el.copyStatus.textContent = `${fill(t.copy.done, { name: c.name })} ${t.copy.kept}`;
  }

  el.connect.addEventListener("click", async () => {
    let port: SerialPort;
    try {
      port = await navigator.serial.requestPort();
    } catch {
      return; // the visitor closed the list
    }
    await run(async (ctx) => {
      if (!ctx.current()) return;
      el.connectStatus.textContent = t.connect.busy;
      connectFailed = false;
      newConnection(session); // R7, R18: nothing from an earlier connection counts or stays ticked
      clearConsents();
      logText = "";
      try {
        currentPort = port;
        dongle = await EsptoolDongle.connect(port, addLog);
        identity = await identify(dongle);
        el.connectStatus.textContent = t.live.connected;
        const id = identity;
        $("[data-f=chip]").textContent = id.chip;
        $("[data-f=revision]").textContent = `v${id.revision.major}.${id.revision.minor}`;
        $("[data-f=mac]").textContent = id.mac;
        $("[data-f=flash]").textContent = fill(t.found.flashMb, { n: String(Math.round(id.flashBytes / 1048576)) });
        $("[data-f=secureBoot]").textContent = id.secureBoot ? t.found.flags.on : t.found.flags.off;
        $("[data-f=flashEncryption]").textContent = id.flashEncryption ? t.found.flags.on : t.found.flags.off;
        $("[data-f=slot]").textContent = id.firmware.kind === "solite" ? `ota_${id.firmware.slot}` : t.found.flags.none;
        $("[data-f=firmware]").textContent =
          id.firmware.kind === "solite" ? fill(t.found.firmware.solite, { version: id.firmware.version }) : t.found.firmware[id.firmware.kind];
        const fit = id.unfit.length === 0;
        el.verdict.dataset.state = fit ? "fit" : "unfit";
        el.verdict.textContent = fit
          ? t.found.fit
          : fill(t.found.unfit, { reasons: id.unfit.map((r: UnfitReason) => t.found.reasons[r]).join(", ") });
      } catch {
        connectFailed = true;
        el.connectStatus.textContent = t.connect.failed;
        await closeDongle();
        el.connectStatus.textContent = t.connect.failed;
      }
    }, false, false).catch(async () => {
      // the dongle was lost while it was identified
      connectFailed = true;
      el.connectStatus.textContent = t.connect.lost;
      await closeDongle();
    });
    render();
  });

  navigator.serial.addEventListener("disconnect", (event) => {
    if (dongle === null || event.target !== currentPort) return;
    // A write ends with a reset that may re-plug the bridge; only a loss before it is a failure (R17).
    if (busy) {
      if (wd.currentStep() !== "reset") abortRun?.(new Error(t.connect.lost));
      return;
    }
    connectFailed = true;
    void closeDongle().then(() => (el.connectStatus.textContent = t.connect.lost));
  });

  el.releaseBtn.addEventListener("click", async () => {
    if (busy || dongle === null) return;
    connectFailed = false;
    await closeDongle();
    el.connectStatus.textContent = t.found.release.done;
  });

  // R19: leaving the page restarts the dongle; no await is possible, so reset then close are fired and left.
  window.addEventListener("pagehide", () => {
    const d = dongle;
    if (!d) return;
    void restartQuickly(d).then(() => d.close().catch(() => {}));
  });

  el.copyBtn.addEventListener("click", () => {
    const d = dongle!;
    return run(async (ctx) => {
      try {
        await saveCopy(ctx, d);
      } catch (e) {
        if (!ctx.current()) return;
        el.copyStatus.textContent = e instanceof CopyNotSaved ? e.message : fill(t.done.failed, { error: errorText(e) });
      }
    }, false)
      .catch(async (e: unknown) => {
        // a stall or a loss of the dongle (R17)
        el.copyStatus.textContent = errorText(e);
        await closeDongle(d);
      })
      .then(render);
  });

  // Without a save dialog the file was downloaded; the visitor says it is saved, and only then the copy counts.
  tick("saved").addEventListener("change", () => {
    if (tick("saved").checked && pending) {
      try {
        commitCopy(session, pending);
        el.copyStatus.textContent = `${fill(t.copy.done, { name: pending.name })} ${t.copy.kept}`;
      } catch (e) {
        el.copyStatus.textContent = errorText(e);
        tick("saved").checked = false;
      }
    } else session.copy = null;
    render();
  });

  tick("reinstallConfirm").addEventListener("change", render);
  tick("otherDongle").addEventListener("change", render);

  el.file.addEventListener("change", async () => {
    const f = el.file.files?.[0];
    restoreFile = null;
    restoreRefusal = null;
    if (f) {
      restoreFile = { name: f.name, data: new Uint8Array(await f.arrayBuffer()) };
      if (restoreFile.data.length !== FLASH_BYTES) restoreRefusal = "badSize";
      el.other.hidden = !needsOtherConfirm();
      const named = macOfFileName(f.name);
      el.other.querySelector("[data-other-text]")!.textContent = fill(t.act.restore.otherDongle, { mac: named ?? "" });
    } else el.other.hidden = true;
    render();
  });

  /** esptool-js's English messages, for the ones a visitor may meet (N6). */
  function errorText(e: unknown): string {
    const m = e instanceof Error ? e.message : String(e);
    if (/MD5/i.test(m)) return t.done.errorMd5;
    if (/No serial data/i.test(m)) return t.done.errorNoData;
    return m;
  }

  /** A job gets the dongle the click was made on and its run's context; it returns "kept" to stay connected. */
  type Job = (d: EsptoolDongle, ctx: Ctx) => Promise<void | "kept">;

  async function finish(job: Job, done: Action): Promise<void> {
    const d = dongle!;
    action = done;
    const failed = async (e: unknown): Promise<void> => {
      const reason = e instanceof Refused ? refusalText(e.reason) : e instanceof CopyNotSaved ? e.message : errorText(e);
      showResult("failed", t.done.failed.replace("{error}", reason), "", true);
      await closeDongle(d);
    };
    try {
      await run(async (ctx) => {
        let outcome: void | "kept";
        try {
          outcome = await job(d, ctx);
        } catch (e) {
          if (ctx.current()) await failed(e);
          return;
        }
        if (!ctx.current() || outcome === "kept") return;
        const r = t.done[done];
        showResult("ok", fill(r.title, { version }), fill(r.body, { version }));
        await closeDongle(d);
      }, true);
    } catch (e) {
      await failed(e); // a stall or a loss of the dongle (R17)
    }
    render();
  }

  const panel = (name: Action) => $(`[data-action="${name}"]`);
  panel("install").querySelector("[data-run]")!.addEventListener("click", () =>
    finish((d, ctx) => install(d, image, session, { onProgress: ctx.progress }), "install"),
  );
  panel("repair").querySelector("[data-run]")!.addEventListener("click", () =>
    finish(async (d, ctx) => {
      if (tick("repairCopy").checked && !copyTaken()) {
        try {
          await saveCopy(ctx, d);
        } catch (e) {
          // S9: nothing is written, the dongle stays connected, and the visitor sees where they are
          if (!(e instanceof CopyNotSaved)) throw e;
          el.copyStatus.textContent = e.message;
          showResult("failed", e.message, "");
          return "kept";
        }
        if (!copyTaken()) return "kept";
      }
      await repair(d, image, session, { onProgress: ctx.progress });
    }, "repair"),
  );
  panel("reinstall").querySelector("[data-run]")!.addEventListener("click", () =>
    finish((d, ctx) => reinstall(d, image, session, tick("reinstallConfirm").checked, { onProgress: ctx.progress }), "reinstall"),
  );
  panel("restore").querySelector("[data-run]")!.addEventListener("click", () =>
    finish((d, ctx) => restore(d, restoreFile!, session, tick("otherDongle").checked, { onProgress: ctx.progress }), "restore"),
  );
}
