# Spec 007: Solite installer, architecture

## The release, served by the site

- `solite-release.json` (repository root): `{ "version", "tag", "files": [{ "name", "sha256", "size" }] }` for
  `solite-<version>-flash.bin` and `SHA256SUMS`.
- `scripts/fetch-solite-release.mjs`: downloads those files from the GitHub release named by `tag`
  (`https://github.com/mchacher/solite/releases/download/<tag>/<name>`) into `public/solite/<version>/`
  (git-ignored), checks size and SHA-256 against the pin, and skips a file already there and correct. Run by
  `npm run fetch:solite`, called first by `build` (so `validate`, CI and deploy fetch it). This is a build-time
  download, not a page request: the built site loads nothing from another host.
- `scripts/fetch-solite-release.test.mjs`: the pin's checks on a local fake (wrong size, wrong hash refused).

## The flasher's logic: `src/lib/solite-flash/`

Framework-free TypeScript, importable by Node 24's type stripping for the tests (`.ts` import extensions).

- `partitions.ts`: parses an ESP-IDF partition table (32-byte entries, magic `0xAA50`, stops at `0xEBEB` or
  `0xFFFF`); finds `storage`, `ota_0`, `ota_1`, `otadata`.
- `appdesc.ts`: reads `esp_app_desc_t` at an app partition's offset + 0x20 (magic `0xABCD5432`; `version` at +0x10,
  `project_name` at +0x30, 32 bytes each, NUL-terminated).
- `otadata.ts`: the slot that boots (two 32-byte records at otadata and otadata + 0x1000, `ota_seq` and its CRC32;
  the valid record with the highest sequence; none valid: `ota_0`).
- `identify.ts`: from a `Dongle` (below), the facts of R4 and the verdict of R5 (eFuse words read with
  `readReg`: the register addresses of esptool's ESP32 target, `ABS_DONE_0`, `ABS_DONE_1`, `FLASH_CRYPT_CNT`).
- `plan.ts`: given the identify result, the copy state and the image, which actions are allowed and why not
  (R8, R10 to R13); pure, the page renders its answer.
- `actions.ts`: `copy`, `install`, `repair`, `reinstall`, `restore` over a `Dongle`, reporting progress through a
  callback; each refuses what `plan.ts` refuses (the page is not the only guard).
- `dongle.ts`: the `Dongle` interface (`chipName`, `chipRevision`, `mac`, `flashSizeBytes`, `readReg`,
  `readFlash(offset, size, onProgress)`, `flashMd5(offset, size)`, `eraseFlash`, `writeFlash(offset, data,
onProgress)` with MD5 check, `reset`) and `EsptoolDongle`, its implementation over `esptool-js` (pinned
  dependency, bundled by Vite: no remote stub load).
- `md5.ts`: MD5 of a `Uint8Array` (the stub answers MD5; WebCrypto has none).

## The page

- `src/components/SoliteInstaller.astro`: the steps (connect, what is plugged in, copy, the action, done), the copy
  from `SiteCopy.soliteInstaller`, a `<script>` (bundled by Astro) that wires buttons to `actions.ts` and renders
  `plan.ts`'s answer. No framework.
- Routes: `src/pages/en/solite/install/index.astro`, `src/pages/fr/solite/installer/index.astro`; sitemap pair;
  hreflang twins; header's Solite link current.
- The release's version and SHA-256 are passed from `solite-release.json` into the page at build time.

## Tests

- `scripts/solite-flash.test.mjs`: partitions, appdesc, otadata, identify verdicts, plan, and every action against a
  `FakeDongle` (a 16 MB `Uint8Array`, injectable faults: MD5 mismatch, read error), including the refusals.
- `scripts/hw/solite-dongle.mjs` (not in CI, `npm run hw:dongle -- --port <device>`): the same `actions.ts` run in
  Node against a real dongle through a Web Serial shim over the `serialport` package (dev dependency). Steps:
  identify, copy, repair keeping the home, reinstall erasing it, put the copy back, identify again (the version
  read before). Each write followed by a boot check on the serial log.
- `scripts/check-built-html.mjs`: both installer pages valid; `check-external-requests` covers the bundle.

## Docs

- `CLAUDE.md`: the installer, the pin and how a new Solite release reaches the site (bump `solite-release.json`
  in a PR).
- Spec 006's page: the « Preview » badge removed; the install section leads to the installer.
