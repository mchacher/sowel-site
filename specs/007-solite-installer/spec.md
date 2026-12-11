# Spec 007: Solite, install and repair from the browser

**Status**: Approved by the maintainer (2026-12-10, autonomy granted: build, test on the debug dongle, merge once
CI is green and the real-dongle test passes)
**Parent**: spec 006 (the Solite page); Solite's roadmap, row « Install and repair from the browser »
**Depends on**: spec 006

## Context

Solite runs in a Sonoff Dongle Max. Today its first install needs a terminal and `esptool` (Solite's
`docs/release.md`, « First flash from a release »), and a box that no longer answers on the network is repaired with
Solite's `scripts/box.sh`, from a clone of the repository. Spec 006 labels Solite « Preview » while its install needs
a terminal. This spec puts the install and the repair in a page of the site, in the browser, over USB.

## Goals

A visitor with a Dongle Max, a USB cable and Chrome or Edge on a computer can, from `/en/solite/install/` and
`/fr/solite/installer/`, with no terminal:

1. **Connect** the dongle (Web Serial) and **see what it is**: the chip and its revision, the MAC address, the flash
   size, whether it is fit for Solite, and what it runs (Solite and its version, or another firmware).
2. **Keep a complete copy** of the dongle (16 MB): the file a browser saves, the same file as `box.sh backup`, so
   `box.sh restore` takes it and the page takes `box.sh`'s.
3. **Install Solite** (a dongle that does not run it): the copy first, then erase the whole flash and write the
   release's image.
4. **Repair a Solite box** that does not answer: write the release again, **keeping the home** (rooms, devices,
   recipes, accounts, Wi-Fi, the Zigbee network) when the box's partition table is the release's. When it is not
   (a box from before the 5 MB slots), the page says the way: save the home from the box's pages if it still answers,
   take the copy, install, then restore the home's backup in the new box's pages.
5. **Put a copy back**: write a 16 MB copy over the whole flash (the dongle's original firmware included).

When it is done, Solite's « Preview » badge goes (the condition of spec 006), and the Solite page's install section
leads to this page first, the terminal way second.

## Requirements

### Browser and connection

- R1. Web Serial only (Chrome, Edge, Opera on a computer). Without it, the page says so in one sentence, names those
  browsers, and links the terminal way (Solite's README, « Install from a release »). Nothing else is shown active.
- R2. The connection uses 921600 baud, then 115200 if the first fails. The dongle enters download mode by itself
  through its USB bridge; if it does not answer, the page says how: hold the button while plugging the cable.
- R3. Only one action runs at a time; every button is disabled during an action; a progress bar with a percentage
  and the step's name. Leaving the page during a write asks for confirmation (`beforeunload`).

### Identify

- R4. Shown: chip, revision, MAC address, flash size, and the firmware: « Solite <version> » (read from the app
  descriptor of the slot the boot data selects), « Another firmware » (a partition table without Solite's
  `storage`, or an app whose project is not Solite's), or « Empty » (no partition table).
- R5. Unfit, and every write refused with the reason (the guards of `box.sh identify`): not an ESP32; a revision below
  3; a flash other than 16 MB; secure boot on (eFuse `ABS_DONE_0` or `ABS_DONE_1`); flash encryption on or once on (any
  bit of `FLASH_CRYPT_CNT`, as `box.sh`). No eFuse is ever written.

### The copy

- R6. The copy reads 0x0 to 0x1000000, then checks the read against the dongle's own MD5 of the same region (the
  flasher stub's command); a mismatch fails the copy (read again). The file is saved through the browser's save dialog
  (File System Access, `showSaveFilePicker`, which every Web Serial browser has), named by default
  `dongle-<mac, 12 hex digits, lower case>-<YYYY-MM-DD>-<HHMM>.bin` (local time: the copy R7b asks for before a put-back must not take the name of the good copy). The page keeps it in memory for this session only. A browser without `showSaveFilePicker` downloads the file instead, and the copy counts once the visitor ticks « I have saved the file » (the tick only confirms the save: the read and its check were done).
- R7. A copy counts as « taken » for this dongle (same MAC), this session and this connection once the read is
  checked and the file is written to disk (the save dialog's file closed without error, or, without the dialog, the
  « I have saved the file » tick). A cancelled dialog or a
  failed write leaves it not taken. Any write to the dongle, and any new connection, makes it not taken again.
- R7b. **The rule of every erasing write**: a write that can change `storage` (install, reinstall, put a copy back)
  needs a copy taken (R7) of the dongle as it is now. No tick, no option skips it: a dongle read as « Empty » or
  « Another firmware » may be a Solite dongle whose write was cut off, its home still in `storage`. Only « Repair,
  keeping the home » (R10) writes without one. `actions.ts` enforces it, not only the page.

### Install (a dongle that does not run Solite)

- R8. Needs a copy taken (R7b). Never offered on a dongle read as Solite (that is Repair, or the full reinstall
  below).
- R9. Erases the whole flash, writes the release's image at 0x0, checks it (MD5), resets the dongle. Then says what
  comes next: the dongle's Wi-Fi hotspot or a network cable, with a link to the quick start (spec 008).

### Repair (a Solite dongle)

- R10. « Repair, keeping the home »: allowed only when the dongle's partition table (0x8000, 0xC00 bytes) is the
  image's, byte for byte. Writes the image at 0x0 (it ends before `storage`, which is never erased), checks, resets.
  A copy is proposed first, ticked by default; unticking it is allowed.
- R11. When the tables differ: « Repair, keeping the home » is refused, with the way of goal 4.
- R12. « Reinstall, erasing the home »: offered on a Solite dongle behind a copy taken (R7b) and a confirmation that
  names what is lost (rooms, devices, recipes, accounts, the Zigbee network); then as R9.

### Put a copy back

- R13. A file of exactly 16 MB (16,777,216 bytes); anything else is refused. The file's name carries a MAC: when it
  is not the connected dongle's, the page says so and asks for a confirmation. Needs a copy taken (R7b) of the
  dongle as it is now. Writes the whole flash, checks (MD5), resets.

### The release

- R14. The image is the release pinned in `solite-release.json` (version, file names, SHA-256), served by the site
  itself (no request to another host). The page checks the file's SHA-256 in the browser before any write and
  shows the version. A mismatch refuses every write.

### Copy, wording, accessibility

- R15. Copy in `en.ts` and `fr.ts`, typed by `SiteCopy`. Plain words: « dongle », never « key »; « copy » for the
  16 MB file and « backup » for the home's backup made by the box's pages. No em dash, no middle dot.
- R17. No action hangs: when an action's progress does not move for 30 s, the page stops it and says what to do
  (unplug, plug back, connect again). Closing the port has its own time limit. esptool's log of the session is kept
  in a closed « Details » block, so a failure can be reported.
- R18. Every tick and confirmation is cleared when a dongle is connected, and none is restored by the browser on a
  reload (`autocomplete="off"`).
- R19. The page never leaves a dongle in download mode: releasing it (the button, a lost connection, leaving the page) restarts it into its firmware.
- R16. Every state is text, not color alone; buttons are real `<button>`s; the progress is a `<progress>` with a
  label; status changes are announced (`aria-live="polite"`).

## Non-goals

| Not here                                | Where                                                     |
| --------------------------------------- | --------------------------------------------------------- |
| The Wi-Fi from the page, the serial log | Later, a line in Solite's roadmap row                     |
| The EFR32 radio's firmware              | Solite's roadmap, « Daily use »                           |
| Updating a box that answers             | The box's own pages (updates over the network)            |
| Older releases, or a choice of release  | The pinned release only; a new release bumps the pin (PR) |

## Facts and sources

| Fact                                                                       | Source                                                    | Read on    |
| -------------------------------------------------------------------------- | --------------------------------------------------------- | ---------- |
| Solite's partition table (`storage` at 0xA20000), image layout, the guards | Solite `firmware/partitions.csv`, `scripts/box.sh`        | 2026-12-10 |
| The first install by terminal                                              | Solite `docs/release.md`, « First flash from a release »  | 2026-12-10 |
| Web Serial support                                                         | Chrome, Edge and Opera on desktop; not Firefox nor Safari | 2026-12-10 |

## Review notes

- 2026-12-11: `EsptoolDongle` lives in `esptool-dongle.ts`, not `dongle.ts`, so the Node tests never import esptool-js.
- 2026-12-11: R5 refuses any bit of `FLASH_CRYPT_CNT`, as `box.sh` does (the maintainer's session): an even count means encryption was on once, not a dongle to write blind.
- 2026-12-11: `ABS_DONE_1` counts only from chip revision 3 (esptool's rule); revisions below 3 are unfit anyway.
- 2026-12-11: the « Preview » label is gone everywhere (home hero, the three ways, the Solite page); `checkWays` now fails on any badge.
- 2026-12-11: the next-steps link after an install points at Solite's README until spec 008's guide pages exist, then at the guide.
- 2026-12-11: a copy of a dongle is read in 256 KB commands: esptool-js appends every packet to one buffer, so one 16 MB command is quadratic.
- 2026-12-11: restore also refuses a file made of one repeated byte (a blank 0xFF file would wipe the dongle), as `box.sh restore` does.
- 2026-12-11: the file name's MAC is read from `dongle-<mac>-...` and from `box.sh`'s `dongle-max-<mac>-...`; a name with no MAC is accepted without the confirmation.
- 2026-12-11: `lint:built` now also scans built `.js` for any host address, so the esptool bundle is covered.
- 2026-12-11: the repair's optional copy runs inside the same click (copy, then write); a failed copy stops before any write.
- 2026-12-11: after the risk review, R7b replaces the « I do not need a way back » tick (a write cut off early can make
  a Solite dongle read as Empty or Another firmware while its home is still in `storage`); a copy is taken only once
  on disk (R6, R7); R17 and R18 added.
- 2026-12-11: R17's 30 s applies to steps that report progress (read, write). The single commands that report nothing
  get esptool's own limit, a little more: the chip erase 130 s, an MD5 of the flash 140 s, and the check after the last
  block (the stub still programs it, which can be many MB of 0xFF, then hashes: esptool allows 40 s per MB written and
  8 s per MB hashed) a backstop of 10 minutes. No limit while the save dialog is open. A job whose run was stopped is
  ignored from then on.
- 2026-12-11: the copy's save dialog opens first, on the click, before the 4-minute read (a browser lets a page open it
  only soon after a click); a cancelled dialog costs nothing.
- 2026-12-11: the page is laid out as a tool (spec 007 unchanged): a compact head with the pinned release, numbered panels with a state chip each, the device as a monospace table (nine rows), progress with bytes, esptool's log as a terminal block; the quoted labels of the guide are unchanged, the guide's count of device rows follows.
