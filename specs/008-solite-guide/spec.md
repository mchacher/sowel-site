# Spec 008: Solite, quick start and guide

**Status**: Approved by the maintainer (2026-12-10, « une page de quick start sur le site sowel.org pour Solite et
documenter globalement Solite », built in autonomy)
**Parent**: spec 006 (the Solite page); Solite's roadmap inbox, « A user manual for Solite alone » (2026-12-07)
**Depends on**: specs 006 and 007

## Context

Spec 006 presents Solite; its links reach only Solite's README (a developer install) and Sowel's manual (the link
seen from Sowel). Someone who installs Solite on a Dongle Max with no Sowel has no guide. Decision (maintainer,
2026-12-10): Solite's user guide lives on sowel.org, beside its page, not in Solite's repository nor on
docs.sowel.org.

## Goals

A guide for a person who is not a developer, in English and French, from the dongle in its box to a home that runs
on its own:

| Slug (en / fr)                                      | Says                                                                                                                                                                                                     |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quick-start` / `demarrage-rapide`                  | The quick start: what to buy, install from the browser (spec 007), Wi-Fi hotspot or cable, the first account, pair a first device, pick its room, accept a proposed recipe. Ten steps, about 20 minutes. |
| `install-and-repair` / `installer-et-reparer`       | The installer page step by step, the copy, the repair keeping the home, putting a copy back; the terminal way in short                                                                                   |
| `devices-and-rooms` / `appareils-et-pieces`         | Pairing from the Devices page, rooms, equipments and their types, last seen, the tested devices written for users                                                                                        |
| `recipes-and-modes` / `recettes-et-modes`           | Proposed recipes, adding one by hand, the recipes catalogue, modes                                                                                                                                       |
| `everyday` / `au-quotidien`                         | The dashboard, accounts, language, Settings (network, Resources and the radio's freshness)                                                                                                               |
| `backup-and-updates` / `sauvegarde-et-mises-a-jour` | The home's backup and its restore, the hourly check for updates and installing one, factory reset                                                                                                        |
| `with-sowel` / `avec-sowel`                         | Attaching Solite to a Sowel, what Sowel shows, what happens when the link drops; links to Sowel's manual                                                                                                 |
| `troubleshooting` / `en-cas-de-souci`               | The box does not answer, lost Wi-Fi, a device silent, the safe mode said plainly, when to use the installer's repair                                                                                     |

- An index page per language listing the eight pages in this order, the quick start first and set apart.
- Pages at `/en/solite/guide/<slug>/` and `/fr/solite/guide/<slug>/`, index at `/en/solite/guide/` and
  `/fr/solite/guide/`, in the tutorial layout (numbered steps, callouts, tables, screenshots), tagged « Solite ».
- The Docs menu gains a « Solite » group (the index and the eight pages). The Solite page (spec 006) links the quick
  start from its head and its install section, and the guide index from its foot. The installer (spec 007) links the
  quick start once done.

## Requirements

- Facts from Solite's living spec at release 0.14.4 (`docs/living-spec/`), its README and `docs/release.md`, and
  Sowel's manual `docs/user/annexes.md` for the link. Nothing the box does not do today. Menu and button names as
  the box's interface shows them, in each language (Solite's `ui/src/i18n/`).
- Screenshots from Solite's interface on the Mac host with a simulated radio and a synthetic scenario
  (`solite-host --sim scenarios/garage.json --serve`), one set per language, at most four per language, WebP, no
  real home's names. Reused where spec 006 already has the shot.
- Wording: spec 006's and the site's rules (« dongle », no em dash nor middle dot, French spacing, the safe mode
  not put forward as a feature but explained in troubleshooting). Second person, short sentences.
- Copy in content files typed like the tutorials (`src/content/tutorials/types`), one file per page and language;
  the parity check covers them.
- Every page has its metadata, canonical, hreflang twin, and is in the sitemap.

## Non-goals

| Not here                      | Where                                                 |
| ----------------------------- | ----------------------------------------------------- |
| Developer docs (build, specs) | Solite's repository                                   |
| Sowel's side of the link      | Sowel's manual (`docs.sowel.org`, « Solite »), linked |
| Search inside the guide       | Later, if the guide grows                             |
