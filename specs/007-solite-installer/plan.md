# Spec 007: Solite installer, plan

1. `solite-release.json` pinned to Solite 0.14.4; `fetch-solite-release.mjs` and its test; `build` runs it;
   `public/solite/` git-ignored.
2. `src/lib/solite-flash/` and `scripts/solite-flash.test.mjs` (tests first, with `FakeDongle`).
3. `EsptoolDongle` over `esptool-js`; the page, its copy (English, then French), routes, sitemap; spec 006's badge
   and install section.
4. `npm run validate`; screenshots of the page (desktop and phone, light and dark; a browser without Web Serial).
5. `scripts/hw/solite-dongle.mjs` on the debug dongle (granted 2026-12-10): the whole sequence, the box back as it
   was. The result written in this plan's « Hardware run » below.
6. Agent review, PR. Merge once CI is green and step 5 passed.

## Test plan

| Module                     | Scenario                                                                                         | Expected                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| `fetch-solite-release`     | a file of the wrong size or hash                                                                 | refused, nothing left in `public/solite/`         |
| `partitions`               | Solite's table; an empty flash (`0xFF`); a table without `storage`                               | entries; none; « Another firmware »               |
| `appdesc`, `otadata`       | Solite 0.14.4's image; otadata erased; slot 1 with the higher seq                                | `solite`, `0.14.4`; `ota_0`; `ota_1`              |
| `identify`                 | revision 1; 4 MB flash; `ABS_DONE_1`; `FLASH_CRYPT_CNT` = 1, 2, 3                                | unfit, each with its reason; any bit set is unfit |
| `plan`                     | Solite dongle, same table / other table; Empty; Another, no copy                                 | repair / refused with the way; install / refused  |
| `actions.copy`             | stub MD5 differs from the read                                                                   | fails, no file offered                            |
| `actions.repair`           | tables equal                                                                                     | `storage` bytes untouched, image written          |
| `actions.install`          | no copy (Empty, Another); copy of another MAC, connection, or from before a write; Solite dongle | refused each time                                 |
| `actions.restore`          | no fresh copy; 16 MB − 1 byte; MAC in the name differs                                           | refused; refused; needs the confirmation          |
| page                       | release hash mismatch                                                                            | every write refused                               |
| `check-built-html`         | built site                                                                                       | both installer pages, hreflang, sitemap pair      |
| `check-external-requests`  | built site with the esptool bundle                                                               | no request to another host                        |
| By hand (Playwright)       | Chrome without a port; a browser without `navigator.serial`                                      | the connect step; the R1 message                  |
| `hw/solite-dongle` (debug) | identify, copy, repair, reinstall, put back, identify                                            | each step passes; the box as before               |

## Hardware run

Step 5 is split. The script `scripts/hw/solite-dongle.mjs` has the whole sequence behind flags (`--identify`,
`--copy <out>`, `--repair`, `--reinstall`, `--restore <file>`; each write also needs `--yes-write`), with a boot check
on the serial log after each write.

Read-only part, 2026-12-11, debug dongle (`/dev/cu.usbserial-20130`):

- `--identify`: ESP32 revision v3.1, MAC 20:50:0d:b5:a4:2c, 16 MB, secure boot off, flash encryption off, fit, runs
  Solite 0.14.4 (slot ota_1, read through otadata, whose CRC check passed on the real record).
- `--copy`: one 16 MB read at 921600 baud (about 3 minutes), the read matched the stub's MD5, saved outside the
  repository. Its partition table equals the release image's, so « Repair, keeping the home » is allowed.

Write part, 2026-12-11, same dongle:

- `--repair --yes-write`: the image written at 0x0, MD5 checked, boot check passed; the dongle then ran Solite 0.14.4
  from `ota_0` (otadata rewritten blank by the image), its home kept.
- `--with-copy <copy> --reinstall --restore <copy> --yes-write`: the whole flash erased, the image written, boot check
  passed (a blank Solite); then the 16 MB copy written back, and identify read Solite 0.14.4 from `ota_1` again.
- After the put back, the serial log: `storage: /data, 600 KB used`, the Wi-Fi settings read, `serving:`, attached to
  Sowel (`mdns: ... attached 1`); `GET /api/v1/health` answered `ok`. The dongle is as it was before the run.
- Not covered by this run: the Web Serial path of the browser itself (the same actions and esptool layer ran through a
  Node shim of the Web Serial API).

Browser run, 2026-12-11: the built page (`dist/`, served on localhost) in a real Chromium (Playwright), against the
same dongle, through `scripts/hw/browser-bridge.mjs` (WebSocket to the serial port) and a fake `navigator.serial`
injected by `scripts/hw/browser-installer.mjs` (the CSP is bypassed there only for the bridge socket). The visitor path
passed: « Connect the dongle » showed ESP32, v3.1, 16 MB, Solite 0.14.4, fit; « Save a copy (16 MB) » downloaded a
16 777 216-byte file in 224 s; « Repair » (the page's own « save a copy first » tick on) ended « Solite 0.14.4 is
written again » in 258 s. It found one real bug: after a repair the dongle stayed in reset, because esptool-js's hard
reset only releases RTS and expects the chip already held; `EsptoolDongle.reset()` now pulses EN low then high first.
With the fix, a second browser repair ended with `/api/v1/health` `ok` 13 s after the page's « done ». The Node run's
boot check had hidden this by reopening the port, which restarts the chip.
Browser run after the risk review, 2026-12-11 (same bridge and dongle, `showSaveFilePicker` mocked to write into the scratchpad): connect, « Save a copy » wrote 16 777 216 bytes through the dialog and counted only after `close()` (225 s), « Repair » ended « Solite 0.14.4 is written again » in 34 s more, the « Details » block held 4 517 characters of esptool log, closed; `/api/v1/health` was `ok` (uptime 1 m 33 s) within 90 s of the page's « done ». Install, Reinstall, Put back and erase were not run.

Second browser run, 2026-12-11 (second review fixes, watchdog on): connect, copy through the mocked dialog (file named `dongle-<mac>-2026-12-11-0901.bin`), then « Put the copy back » with that same fresh copy: the step after « write 100 % » was « Checking » for 18.5 s, then « The copy is back on the dongle »; connecting again read Solite 0.14.4. The dongle stayed in its bootloader after that last connect until a reset (the Node script's identify), then `/api/v1/health` was `ok` at once. Install and Reinstall were not run.
