# Spec 006: Solite, and three ways to use Sowel

**Status**: Draft, for the maintainer's review
**Parent**: sowel spec 209 (launch plan); the Solite project (`mchacher/solite`, public, release 0.14.0 on 2026-12-07)
**Depends on**: spec 001 (the showcase page), spec 005 (the Docs menu)

## Context

The site says what Sowel is: an engine on the visitor's own server. Solite now exists beside it: Sowel's model
(zones, equipments, recipes, modes) in an off-the-shelf Zigbee key, the Sonoff Dongle Max. Solite is not only an
add-on of Sowel. It runs a garage, a workshop, a pool house or a small home **on its own**, with no server, no
Docker and no cloud; and when a Sowel exists, it becomes part of it. A visitor has three ways in, and the site
shows only one.

This spec makes the site present the three, and gives Solite a page of its own. The site's scope changes: from
« one page that says what Sowel is » to « Sowel, in two forms ». `CLAUDE.md` (« What this is ») says so.

## Goals

- A visitor sees, right after the hero, that there are three ways to use Sowel and which one fits them:
  - **Sowel alone**: the whole home, on a small server (mini PC, NAS or Raspberry Pi) with Docker. About twenty
    integrations, energy, long history, plugins.
  - **Solite alone**: an annex or a small home, in a Zigbee key of about 43 $. No server, no Docker, no cloud.
  - **Sowel and Solite together**: the annex's equipments appear live in Sowel and are ordered from it; Solite
    stays in charge of what it runs, and keeps running when the link drops.
- A page for Solite says what it does today, what it does not, how it joins a Sowel, and how to install it.
- Solite is labelled **Preview** (« Aperçu ») everywhere on the site while its install needs a terminal.
- The common thread is said once: the same model in a server or in a key; no Sowel cloud, no telemetry, your data
  stays at home.

## Non-goals

| Not here                                    | Where                                                                                        |
| ------------------------------------------- | -------------------------------------------------------------------------------------------- |
| A Solite user manual                        | Does not exist yet. A line in Solite's roadmap inbox; the page links to Solite's README      |
| A tutorial « Flash a Dongle Max »           | Once flashing needs no terminal (a browser flasher, self-hosted). A line in Solite's roadmap |
| The coupling's manual                       | `docs.sowel.org`, page « Solite » (`user/annexes`), linked from here                         |
| A comparison table between the two products | The three cards say who each is for; no feature-by-feature grid                              |
| A Solite section in the Docs menu           | Later, with the Solite manual                                                                |
| A change in Sowel or Solite                 | Forbidden by spec 209. A need of the site that a product lacks becomes an issue there        |

## Functional requirements

### The « Three ways » section on the home page

- Placed right after the hero, before « The model ». Anchor `#ways`, listed first in the section nav and the
  header's section links.
- Three cards, same layout, each: a small drawing (a server; a key; the two linked), a title, who it is for, two
  or three facts, one link.

| Card            | Title (fr / en)                                                                | Link                                               |
| --------------- | ------------------------------------------------------------------------------ | -------------------------------------------------- |
| Sowel           | « Toute la maison, sur votre serveur » / "The whole home, on your server"      | `#install` (the existing install section)          |
| Solite, Preview | « Une dépendance, dans une clé Zigbee » / "An annex, in a Zigbee key"          | `/fr/solite/`, `/en/solite/`                       |
| Both            | « La dépendance dans votre maison Sowel » / "The annex inside your Sowel home" | `/fr/solite/#avec-sowel`, `/en/solite/#with-sowel` |

- Under the cards, one line for the common thread: the same zones, equipments, recipes and modes in both; no Sowel
  cloud, no telemetry, your data stays at home.

### The Solite page (`/fr/solite/`, `/en/solite/`)

In this order:

1. **Head**: the « Preview » badge, the title (« Sowel dans une clé Zigbee » / "Sowel in a Zigbee key"), a lead
   (an annex or a small home that runs itself, no server, no Docker, no cloud), the key and its price: the Sonoff
   Dongle Max, about 43 $ (see « Facts and sources »). A screenshot of Solite's home page.
2. **What it does today**: you join it to Wi-Fi from your phone, or plug in an Ethernet cable; you pair Zigbee
   devices from its pages; it proposes the equipment type of each, and the recipes that fit each room; you accept
   them. Sowel's recipes (motion light, switch light, schedule, presence thermostat and heater, state watch) run in
   the key, with its modes and a dashboard. Local accounts with a password, a full backup to a file, signed updates
   that it finds and installs itself.
3. **What it does not do** (said plainly, not hidden): Zigbee only (no Wi-Fi devices, no cloud integrations); a
   list of tested devices, not all of Zigbee; the last 24 hours of history, lost at a restart; no energy pages.
4. **With Sowel** (anchor `avec-sowel` / `with-sowel`): attached from Sowel with a code shown by Solite; its rooms
   become zones of the home, its equipments are Sowel's, live, on the dashboard and in recipes; orders from Sowel go
   to Solite, which applies its own rules; when the link drops, Solite keeps running and Sowel shows it
   unreachable. A screenshot of a Solite room inside Sowel. Link: the « Solite » page of the Sowel manual.
5. **Install (Preview)**: for now, for people at ease with a terminal: download the release image and write it with
   `esptool`. Two links: « Install from a release » in Solite's README, and the Releases page. A box already running
   Solite updates itself from its own pages. One line: the browser install comes later.
6. **Data stays at home**: the same rule as Sowel, with what Solite reads outside: the time (NTP) and, for updates,
   its releases on GitHub.

### Navigation

- Header: a « Solite » link between the section links and Docs, on every page; current on the Solite page.
- Footer: a « Solite » link.
- Language switch: `/fr/solite/` ↔ `/en/solite/`, with its anchors.

## Facts and sources

Nothing about another product is published without a source and a date (CLAUDE.md).

| Fact                                                                                      | Source                                                                   | Read on    |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------- |
| Sonoff Dongle Max (Dongle-M, EFR32MG24), regular price 42.90 $ (34.30 $ on sale that day) | sonoff.tech, product page « SONOFF Dongle Max Zigbee/Thread PoE Dongle » | 2026-12-07 |
| What Solite does and does not do                                                          | Solite's living spec (`docs/living-spec/README.md`), release 0.14.0      | 2026-12-07 |
| What the coupling does                                                                    | Sowel manual, `docs/user/annexes.md`                                     | 2026-12-07 |

The price is written « about 43 $ » in both languages (the store sells in dollars). The maintainer may prefer a euro
figure: it then needs its own source and date.

## Wording

- The rules of spec 209 apply to Solite as to Sowel: no « unique », no « sandboxed », no « no network traffic ».
- Solite's recipe proposals are true today (Solite spec 063): « it proposes », not « it will propose ».
- No device count that ages: « a list of tested Zigbee devices », linked to Solite's README.
- « Preview » / « Aperçu » is a badge, not amber (amber means « on, running now »).

## Requirements

- Copy in `en.ts` and `fr.ts` only, typed by `SiteCopy`; `npm run lint:i18n` covers the new keys.
- The Solite page has its metadata, canonical, hreflang pair, Open Graph tags, and is in the sitemap.
- Screenshots: Solite's pages shot on the Mac host with a simulated radio (`solite-host --sim`, a synthetic
  scenario), one per language; the Sowel room is the manual's `annex-zone-{fr,en}.png` (shot on the anonymised
  showroom). No real home's names. WebP, sized as the existing ones.
- No third-party request: the drawings are inline SVG, the images are served from the site.
