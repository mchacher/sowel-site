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
import type { RestoreRefusal, Session, Step } from "../lib/solite-flash/actions.ts";
import type { SoliteInstallerPage } from "../content/types.ts";

type Action = "install" | "repair" | "reinstall" | "restore";

class CopyNotSaved extends Error {}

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
  let stalled = false;
  let lastProgress = 0;
  let lastStep: Step = "identify";
  let busy = false;
  let restoreFile: { name: string; data: Uint8Array } | null = null;
  let restoreRefusal: RestoreRefusal | null = null;

  const el = {
    release: $("[data-release]"),
    connect: $<HTMLButtonElement>("[data-connect]"),
    connectStatus: $("[data-connect-status]"),
    found: $("[data-found]"),
    verdict: $("[data-verdict]"),
    copyStep: $("[data-copy-step]"),
    copyBtn: $<HTMLButtonElement>("[data-copy]"),
    copyStatus: $("[data-copy-status]"),
    act: $("[data-act]"),
    progress: $("[data-progress]"),
    bar: $<HTMLProgressElement>("progress"),
    step: $("[data-step]"),
    result: $("[data-result]"),
    file: $<HTMLInputElement>("[data-file]"),
    other: $("[data-other]"),
    details: $("[data-details]"),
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

  function render(): void {
    el.connect.disabled = busy || dongle !== null;
    const fit = identity !== null && identity.unfit.length === 0;
    el.found.hidden = identity === null;
    el.copyStep.hidden = !fit;
    el.act.hidden = !fit;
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
    if (stalled) return;
    lastProgress = Date.now();
    lastStep = step;
    const n = Math.round(Math.min(1, Math.max(0, fraction)) * 100);
    el.progress.hidden = false;
    el.bar.value = n;
    el.step.textContent = fill(t.progress.percent, { step: t.progress[step], n: String(n) });
  }

  function guard(e: BeforeUnloadEvent): void {
    e.preventDefault();
    e.returnValue = "";
  }

  // R17: no progress for 30 s stops the action. The erase, the verifications and the final check are single commands
  // that report nothing while they run, so they get esptool's own limit for them (120 s).
  const IDLE_MS = 30_000;
  const SLOW_IDLE_MS = 120_000;
  const SLOW_STEPS: Step[] = ["erase", "verify", "check"];

  function showLog(): void {
    el.details.hidden = logText === "";
    el.detailsLog.textContent = logText;
  }

  function addLog(line: string): void {
    // Serial traffic text from esptool-js, no secret in it; bounded to the last 20 000 characters.
    logText = `${logText}${line}\n`.slice(-20_000);
  }

  async function run(job: () => Promise<void>, writes: boolean, watch = true): Promise<void> {
    busy = true;
    stalled = false;
    lastProgress = Date.now();
    lastStep = "identify";
    el.result.hidden = true;
    if (writes) window.addEventListener("beforeunload", guard);
    render();
    let timer: ReturnType<typeof setInterval> | undefined;
    const interrupt = new Promise<never>((_, reject) => {
      abortRun = reject;
      if (watch)
        timer = setInterval(() => {
          const limit = SLOW_STEPS.includes(lastStep) ? SLOW_IDLE_MS : IDLE_MS;
          if (Date.now() - lastProgress > limit) {
            stalled = true;
            reject(new Error(t.done.stalled));
          }
        }, 1000);
    });
    const work = job();
    work.catch(() => {}); // a job left behind by a stall must not raise later
    try {
      await Promise.race([work, interrupt]);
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
    $("[data-result-title]").textContent = title;
    $("[data-result-body]").textContent = body;
    const a = $("[data-result-again]");
    a.hidden = !again;
    a.textContent = again ? t.done.again : "";
    $<HTMLAnchorElement>("[data-result-next]").hidden = kind === "failed";
  }

  async function closeDongle(): Promise<void> {
    try {
      await dongle?.close();
    } catch {
      // the port is gone already
    }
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
    tick("repairCopy").checked = true;
    restoreFile = null;
    restoreRefusal = null;
    el.file.value = "";
  }

  interface SaveHandle {
    createWritable(): Promise<{ write(d: BufferSource): Promise<void>; close(): Promise<void>; abort(): Promise<void> }>;
  }

  /**
   * R6, R7: the save dialog opens first (it needs the click that started this), then the dongle is read and checked,
   * then the file is written; the copy counts only once `close()` has resolved. A cancel or an error leaves it not taken.
   */
  async function saveCopy(): Promise<void> {
    const picker = (window as unknown as { showSaveFilePicker?: (o: object) => Promise<SaveHandle> }).showSaveFilePicker;
    if (!picker) throw new CopyNotSaved(t.copy.noPicker);
    const now = new Date();
    let handle: SaveHandle;
    try {
      handle = await picker({ suggestedName: copyFileName(identity!.mac, now), types: [{ description: "Dongle copy", accept: { "application/octet-stream": [".bin"] } }] });
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") throw new CopyNotSaved(t.copy.notSaved);
      throw new CopyNotSaved(fill(t.copy.saveFailed, { error: e instanceof Error ? e.message : String(e) }));
    }
    const c = await copy(dongle!, now, session, showProgress);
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
    await run(async () => {
      el.connectStatus.textContent = t.connect.busy;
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
        $("[data-f=firmware]").textContent =
          id.firmware.kind === "solite" ? fill(t.found.firmware.solite, { version: id.firmware.version }) : t.found.firmware[id.firmware.kind];
        const fit = id.unfit.length === 0;
        el.verdict.dataset.state = fit ? "fit" : "unfit";
        el.verdict.textContent = fit
          ? t.found.fit
          : fill(t.found.unfit, { reasons: id.unfit.map((r: UnfitReason) => t.found.reasons[r]).join(", ") });
      } catch {
        el.connectStatus.textContent = t.connect.failed;
        await closeDongle();
        el.connectStatus.textContent = t.connect.failed;
      }
    }, false, false);
    render();
  });

  navigator.serial.addEventListener("disconnect", (event) => {
    if (dongle === null || event.target !== currentPort) return;
    // A write ends with a reset that may re-plug the bridge; only a loss before it is a failure (R17).
    if (busy) {
      if (lastStep !== "reset") abortRun?.(new Error(t.connect.lost));
      return;
    }
    void closeDongle().then(() => (el.connectStatus.textContent = t.connect.lost));
  });

  el.copyBtn.addEventListener("click", () =>
    run(async () => {
      try {
        await saveCopy();
      } catch (e) {
        el.copyStatus.textContent = e instanceof CopyNotSaved ? e.message : fill(t.done.failed, { error: errorText(e) });
      }
    }, false)
      .catch(async (e: unknown) => {
        // a stall or a loss of the dongle (R17)
        el.copyStatus.textContent = errorText(e);
        await closeDongle();
      })
      .then(render),
  );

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

  async function finish(job: () => Promise<void>, done: Action): Promise<void> {
    const failed = async (e: unknown): Promise<void> => {
      const reason = e instanceof Refused ? refusalText(e.reason) : e instanceof CopyNotSaved ? e.message : errorText(e);
      showResult("failed", t.done.failed.replace("{error}", reason), "", true);
      await closeDongle();
    };
    try {
      await run(async () => {
        try {
          await job();
        } catch (e) {
          await failed(e);
          return;
        }
        if (stalled) return;
        const d = t.done[done];
        showResult("ok", fill(d.title, { version }), fill(d.body, { version }));
        await closeDongle();
      }, true);
    } catch (e) {
      await failed(e); // a stall or a loss of the dongle (R17)
    }
    render();
  }

  const opts = { onProgress: showProgress };
  const panel = (name: Action) => $(`[data-action="${name}"]`);
  panel("install").querySelector("[data-run]")!.addEventListener("click", () =>
    finish(() => install(dongle!, image, session, opts), "install"),
  );
  panel("repair").querySelector("[data-run]")!.addEventListener("click", () =>
    finish(async () => {
      if (tick("repairCopy").checked && !copyTaken()) await saveCopy();
      await repair(dongle!, image, session, opts);
    }, "repair"),
  );
  panel("reinstall").querySelector("[data-run]")!.addEventListener("click", () =>
    finish(() => reinstall(dongle!, image, session, tick("reinstallConfirm").checked, opts), "reinstall"),
  );
  panel("restore").querySelector("[data-run]")!.addEventListener("click", () =>
    finish(() => restore(dongle!, restoreFile!, session, tick("otherDongle").checked, opts), "restore"),
  );
}
