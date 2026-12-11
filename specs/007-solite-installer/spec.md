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
  3; a flash other than 16 MB; secure boot on (eFuse `ABS_DONE_0` or `ABS_DONE_1`); flash encryption on (an odd
  number of bits in `FLASH_CRYPT_CNT`). No eFuse is ever written.

### The copy

- R6. The copy reads 0x0 to 0x1000000, then checks the read against the dongle's own MD5 of the same region (the
  flasher stub's command); a mismatch fails the copy (read again). The file is offered as a download named
  `dongle-<mac, 12 hex digits, lower case>-<YYYY-MM-DD>.bin`. The page keeps it in memory for this session only.
- R7. A copy counts as « taken » for this dongle (same MAC) and this session once the read is checked and the file
  offered.

### Install (a dongle that does not run Solite)

- R8. Needs a copy taken (R7), or for a dongle « Empty » or « Another firmware », a box ticked « I do not need a way
  back to this firmware ». Never offered on a Solite dongle (that is Repair, or the full reinstall below).
- R9. Erases the whole flash, writes the release's image at 0x0, checks it (MD5), resets the dongle. Then says what
  comes next: the dongle's Wi-Fi hotspot or a network cable, with a link to the quick start (spec 008).

### Repair (a Solite dongle)

- R10. « Repair, keeping the home »: allowed only when the dongle's partition table (0x8000, 0xC00 bytes) is the
  image's, byte for byte. Writes the image at 0x0 (it ends before `storage`, which is never erased), checks, resets.
  A copy is proposed first, ticked by default; unticking it is allowed.
- R11. When the tables differ: « Repair, keeping the home » is refused, with the way of goal 4.
- R12. « Reinstall, erasing the home »: offered on a Solite dongle behind a copy taken (R7) and a confirmation that
  names what is lost (rooms, devices, recipes, accounts, the Zigbee network); then as R9.

### Put a copy back

- R13. A file of exactly 16 MB (16,777,216 bytes); anything else is refused. The file's name carries a MAC: when it
  is not the connected dongle's, the page says so and asks for a confirmation. Writes the whole flash, checks
  (MD5), resets.

### The release

- R14. The image is the release pinned in `solite-release.json` (version, file names, SHA-256), served by the site
  itself (no request to another host). The page checks the file's SHA-256 in the browser before any write and
  shows the version. A mismatch refuses every write.

### Copy, wording, accessibility

- R15. Copy in `en.ts` and `fr.ts`, typed by `SiteCopy`. Plain words: « dongle », never « key »; « copy » for the
  16 MB file and « backup » for the home's backup made by the box's pages. No em dash, no middle dot.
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
- 2026-12-11: R5 follows esptool's rule for `FLASH_CRYPT_CNT` (an odd number of bits set means encryption on), as the spec says; `box.sh` is stricter (any bit). One bit or three bits: unfit; two bits: fit.
- 2026-12-11: `ABS_DONE_1` counts only from chip revision 3 (esptool's rule); revisions below 3 are unfit anyway.
- 2026-12-11: the « Preview » label is gone everywhere (home hero, the three ways, the Solite page); `checkWays` now fails on any badge.
- 2026-12-11: the next-steps link after an install points at Solite's README until spec 008's guide pages exist, then at the guide.
- 2026-12-11: a copy of a dongle is read in 256 KB commands: esptool-js appends every packet to one buffer, so one 16 MB command is quadratic.
- 2026-12-11: restore also refuses a file made of one repeated byte (a blank 0xFF file would wipe the dongle), as `box.sh restore` does.
- 2026-12-11: the file name's MAC is read from `dongle-<mac>-...` and from `box.sh`'s `dongle-max-<mac>-...`; a name with no MAC is accepted without the confirmation.
- 2026-12-11: `lint:built` now also scans built `.js` for any host address, so the esptool bundle is covered.
- 2026-12-11: the repair's optional copy runs inside the same click (copy, then write); a failed copy stops before any write.
