// The Solite release the installer serves (spec 007): the files named in solite-release.json are downloaded from the
// GitHub release at build time, checked against the pin (size and SHA-256), and kept in public/solite/<version>/.
// A build-time download, not a page request: the built site loads nothing from another host.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const RELEASE_BASE = "https://github.com/mchacher/solite/releases/download";

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

/** True when `path` holds exactly the bytes the pin names. */
function isGood(path, file) {
  if (!existsSync(path)) return false;
  const bytes = readFileSync(path);
  return bytes.length === file.size && sha256(bytes) === file.sha256;
}

/**
 * Fetches every file of `pin` into `<outDir>/<version>/`, skipping a file already there and correct. A file of the
 * wrong size or hash is refused and nothing of it is left behind. `fetchImpl` and `base` exist for the tests.
 */
export async function fetchRelease(pin, outDir, { base = RELEASE_BASE, fetchImpl = fetch } = {}) {
  const dir = join(outDir, pin.version);
  mkdirSync(dir, { recursive: true });
  const done = [];
  for (const file of pin.files) {
    const target = join(dir, file.name);
    if (isGood(target, file)) continue;
    rmSync(target, { force: true });
    const url = `${base}/${pin.tag}/${file.name}`;
    const res = await fetchImpl(url);
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.length !== file.size)
      throw new Error(`${file.name}: ${bytes.length} bytes, the pin says ${file.size}`);
    if (sha256(bytes) !== file.sha256)
      throw new Error(`${file.name}: SHA-256 differs from the pin in solite-release.json`);
    const tmp = `${target}.part`;
    writeFileSync(tmp, bytes);
    renameSync(tmp, target);
    done.push(file.name);
  }
  return done;
}
