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
import { Refused, copy, install, macOfFileName, reinstall, repair, restore } from "../lib/solite-flash/actions.ts";
import type { RestoreRefusal, Session, Step } from "../lib/solite-flash/actions.ts";
import type { SoliteInstallerPage } from "../content/types.ts";

type Action = "install" | "repair" | "reinstall" | "restore";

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
  const session: Session = { copy: null };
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
      noWayBackTicked: tick("noWayBack").checked,
    });
    el.copyBtn.disabled = busy || !p.copy.ok;
    const view: Record<Action, boolean> = { install: fw.kind !== "solite", repair: fw.kind === "solite", reinstall: fw.kind === "solite", restore: true };
    for (const name of Object.keys(view) as Action[]) {
      const panel = $(`[data-action="${name}"]`);
      panel.hidden = !view[name];
      const btn = panel.querySelector<HTMLButtonElement>("[data-run]")!;
      const why = panel.querySelector<HTMLElement>("[data-why]")!;
      let refusal: Refusal | RestoreRefusal | null = null;
      if (name === "restore") {
        refusal = !p.restore.ok ? p.restore.reason : restoreRefusal;
        if (!restoreFile) refusal = null;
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
    return session.copy !== null && identity !== null && session.copy.mac === identity.mac.replace(/:/g, "");
  }

  function needsOtherConfirm(): boolean {
    const named = restoreFile ? macOfFileName(restoreFile.name) : null;
    return named !== null && identity !== null && named !== identity.mac.replace(/:/g, "");
  }

  function showProgress(step: Step, fraction: number): void {
    const n = Math.round(Math.min(1, Math.max(0, fraction)) * 100);
    el.progress.hidden = false;
    el.bar.value = n;
    el.step.textContent = fill(t.progress.percent, { step: t.progress[step], n: String(n) });
  }

  function guard(e: BeforeUnloadEvent): void {
    e.preventDefault();
    e.returnValue = "";
  }

  async function run(job: () => Promise<void>, writes: boolean): Promise<void> {
    busy = true;
    el.result.hidden = true;
    if (writes) window.addEventListener("beforeunload", guard);
    render();
    try {
      await job();
    } finally {
      if (writes) window.removeEventListener("beforeunload", guard);
      busy = false;
      el.progress.hidden = true;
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
    identity = null;
    el.connectStatus.textContent = "";
    el.copyStatus.textContent = "";
    render();
  }

  async function saveCopy(): Promise<void> {
    const c = await copy(dongle!, new Date(), showProgress);
    session.copy = c;
    const url = URL.createObjectURL(new Blob([c.data as BlobPart], { type: "application/octet-stream" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = c.name;
    a.textContent = c.name;
    const [before = "", after = ""] = t.copy.done.split("{name}");
    el.copyStatus.replaceChildren(document.createTextNode(before), a, document.createTextNode(`${after} ${t.copy.kept}`));
    a.click();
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
      try {
        dongle = await EsptoolDongle.connect(port);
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
    }, false);
    render();
  });

  navigator.serial.addEventListener("disconnect", () => {
    if (busy || dongle === null) return;
    void closeDongle().then(() => (el.connectStatus.textContent = t.connect.lost));
  });

  el.copyBtn.addEventListener("click", () =>
    run(async () => {
      try {
        await saveCopy();
      } catch (e) {
        el.copyStatus.textContent = fill(t.done.failed, { error: e instanceof Error ? e.message : String(e) });
      }
    }, false).then(render),
  );

  tick("noWayBack").addEventListener("change", render);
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

  async function finish(job: () => Promise<void>, done: Action): Promise<void> {
    await run(async () => {
      try {
        await job();
        const d = t.done[done];
        showResult("ok", fill(d.title, { version }), fill(d.body, { version }));
        await closeDongle();
      } catch (e) {
        const reason = e instanceof Refused ? refusalText(e.reason) : e instanceof Error ? e.message : String(e);
        showResult("failed", t.done.failed.replace("{error}", reason), "", true);
        await closeDongle();
      }
    }, true);
    render();
  }

  const opts = { onProgress: showProgress };
  const panel = (name: Action) => $(`[data-action="${name}"]`);
  panel("install").querySelector("[data-run]")!.addEventListener("click", () =>
    finish(() => install(dongle!, image, session, { ...opts, noWayBackTicked: tick("noWayBack").checked }), "install"),
  );
  panel("repair").querySelector("[data-run]")!.addEventListener("click", () =>
    finish(async () => {
      if (tick("repairCopy").checked && !copyTaken()) await saveCopy();
      await repair(dongle!, image, opts);
    }, "repair"),
  );
  panel("reinstall").querySelector("[data-run]")!.addEventListener("click", () =>
    finish(() => reinstall(dongle!, image, session, tick("reinstallConfirm").checked, opts), "reinstall"),
  );
  panel("restore").querySelector("[data-run]")!.addEventListener("click", () =>
    finish(() => restore(dongle!, restoreFile!, tick("otherDongle").checked, opts), "restore"),
  );
}
