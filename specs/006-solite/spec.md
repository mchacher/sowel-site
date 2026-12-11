# Spec 006: Solite, and three ways to use Sowel

**Status**: Approved 2026-12-07 (« go »). Built; rendered pages for the maintainer's review
**Parent**: sowel spec 209 (launch plan); the Solite project (`mchacher/solite`, public, release 0.14.0 on 2026-12-07)
**Depends on**: spec 001 (the showcase page), spec 005 (the Docs menu)

## Context

The site says what Sowel is: an engine on the visitor's own server. Solite now exists beside it: Sowel's model
(zones, equipments, recipes, modes) in an off-the-shelf Zigbee dongle, the Sonoff Dongle Max. Solite is not only an
add-on of Sowel. It runs a garage, a workshop, a pool house or a small home **on its own**, with no server, no
Docker and no cloud; and when a Sowel exists, it becomes part of it. A visitor has three ways in, and the site
shows only one.

This spec makes the site present the three, and gives Solite a page of its own. The site's scope changes: from
« one page that says what Sowel is » to « Sowel, in two forms ». `CLAUDE.md` (« What this is ») says so.

## Goals

- A visitor sees, right after the hero, that there are three ways to use Sowel and which one fits them:
  - **Sowel alone**: the whole home, on a small server (mini PC, NAS or Raspberry Pi) with Docker. About twenty
    integrations, energy, long history, plugins.
  - **Solite alone**: a small setup (a few Zigbee devices) that runs without worry, in a Zigbee dongle of about 43 $.
    Quick to set up, efficient, responsive; no server, no Docker, no cloud. An apartment is an example in the lead, never the
    promise (the maintainer, 2026-12-11).
  - **Sowel and Solite together**: an annex or a garage run by Solite; its equipments appear live in Sowel and are ordered from it; Solite
    stays in charge of what it runs, and keeps running when the link drops.
- A page for Solite says what it does today, what it does not, how it joins a Sowel, and how to install it.
- Solite is labelled **Preview** (« Aperçu ») on its card, at the head of its page and on its install section, while
  its install needs a terminal.
- The common thread is said once: the same model in a server or in a dongle; no Sowel cloud, no telemetry, your data
  stays at home.

## Wording (maintainer, 2026-12-07)

- The object is a **dongle** (« un dongle »), never a « key » / « clé ».
- The safe mode is not put forward: it is an embedded device's normal guard, not a selling point.

## Review notes (agent review, 2026-12-07)

- Fixed: the updates are found every hour but installed by a person (the hourly check never installs); Solite also
  reads its recipe catalogue on GitHub; « no account » became « no online account » (it has local accounts); the
  energy and history limits are said exactly; power is « USB or PoE ».
- Left: the « in Sowel » screenshot is the manual's, with one light « Disconnected »; the tested devices link to
  Solite's living spec, a developer document, until a user list exists (Solite's roadmap inbox, user manual line).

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

### The hero's two ways in

The hero no longer shows the Docker command (it spoke of Sowel on a server only, before the visitor had a choice;
the maintainer, 2026-12-07). In its place, under the promise and above the film, two tiles, each one link:
« Sowel, sur votre serveur » (the whole home, with Docker; leads to the Install section, which keeps the command) and
« Solite, dans un dongle » (a small setup, no server; leads to the Solite page). Each tile carries its
product's logo: Sowel's house, Solite's house with its antenna. The link to the manual stays under them. Sowel's logo
also stands above the hero's eyebrow, so the landing page shows whose site it is (the maintainer, 2026-12-11).

### The « Three ways » section on the home page

- Placed right after the hero, before « The model ». Anchor `#ways`, listed first in the section nav (the dots and
  the phone dock). The header's section links leave it out: the section sits right under the hero, and the header
  has no room for it once the Solite link is there.
- Three cards, same layout, each: a small drawing (Sowel's logo; Solite's logo; the two linked), a title, who it is
  for, two or three facts, one link.

| Card            | Title (fr / en)                                                               | Link                                               |
| --------------- | ----------------------------------------------------------------------------- | -------------------------------------------------- |
| Sowel           | « Toute la maison, sur votre serveur » / "The whole home, on your server"     | `#install` (the existing install section)          |
| Solite, Preview | « Solite, la domotique sans souci » / "Solite, peace of mind home automation" | `/fr/solite/`, `/en/solite/`                       |
| Both            | « Une annexe dans votre maison Sowel » / "An annex inside your Sowel home"    | `/fr/solite/#avec-sowel`, `/en/solite/#with-sowel` |

- Under the cards, one line for the common thread: the same zones, equipments, recipes and modes in both; no Sowel
  cloud, no telemetry, your data stays at home.

### The Solite page (`/fr/solite/`, `/en/solite/`)

In this order:

1. **Head**: Solite's logo and wordmark (the house with its antenna, from the Solite repository), the title
   (« La domotique sans souci, pour les petites installations » / "Peace of mind home automation, for small
   setups"), a lead (a few Zigbee devices, automation that runs without worry, set up in about twenty minutes, quick to
   react; no server, no Docker, no cloud), two buttons (the quick start, the browser installer), and one line for a
   visitor who has Sowel: Solite can also run an annex or a garage, linked to the « with Sowel » section. On the right, Sonoff's photo of the dongle with
   its name and price (about 43 $, see « Facts and sources »), what a dongle and Zigbee are, and the photo's credit. No
   screenshot in the head (the maintainer, 2026-12-11).
2. **What it does today**: you join it to Wi-Fi from your phone, or plug in an Ethernet cable; you pair Zigbee
   devices from its pages; it proposes the equipment type of each, and the recipes that fit each room; you accept
   them (one card: the recipes are Sowel's, and proposed; the maintainer, 2026-12-07). Sowel's recipes run in
   the dongle, with its modes and a dashboard. Local accounts with a password, a
   full backup to a file, signed updates
   that it looks for every hour and that you install from its pages (the hourly check never installs).
3. **What it does not do** (said plainly, not hidden): Zigbee only (no Wi-Fi devices, no cloud integrations);
   standard Zigbee devices and a list of tested models, not all of Zigbee; 24 hours of history for at most 8
   measures, lost at a restart; no Energy page (a meter shows this hour, today, this month and this year, no charts).
4. **With Sowel** (anchor `avec-sowel` / `with-sowel`): attached from Sowel with a code shown by Solite; its rooms
   become zones of the home, its equipments are Sowel's, live, on the dashboard and in recipes; orders from Sowel go
   to Solite, which applies its own rules; when the link drops, Solite keeps running and Sowel shows it
   unreachable. A screenshot of a Solite room inside Sowel, with what runs on Solite (the manual's shot, where one light
   shows « Disconnected »: to be replaced by a fresh shot when the manual's is). Link: the « Solite » page of the Sowel manual.
5. **Install (Preview)**: for now, for people at ease with a terminal: download the release image and write it with
   `esptool`. Two links: « Install from a release » in Solite's README, and the Releases page. A box already running
   Solite updates itself from its own pages. One line: the browser install comes later.
6. **Data stays at home**: the same rule as Sowel, with what Solite reads outside: the time (NTP) and, on GitHub,
   its releases and its recipe catalogue. « No online account » (it has local accounts).

### Navigation

- Header: a « Solite » link between the section links and the language switch, on every page; current on the
  Solite page.
  The header's section links show from 1280 px (1200 before: the Solite link takes their room); below 480 px the
  Solite link gives way, the three ways and the footer lead there. No page scrolls sideways from 360 px up.
- Footer: a « Solite » link; the footer's links wrap on a narrow phone.
- Language switch: `/fr/solite/` ↔ `/en/solite/` (the page's top; the anchors differ by language).

## Facts and sources

Nothing about another product is published without a source and a date (CLAUDE.md).

| Fact                                                                                                                                                                | Source                                                                                                                                                                                                                                                                              | Read on    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Sonoff Dongle Max (Dongle-M, EFR32MG24), regular price 42.90 $ (34.30 $ on sale that day)                                                                           | sonoff.tech, product page « SONOFF Dongle Max Zigbee/Thread PoE Dongle »                                                                                                                                                                                                            | 2026-12-07 |
| Photo of the Dongle Max (`public/img/dongle-max.webp`, cropped and converted from `https://sonoff.tech/cdn/shop/files/Dongle-Mmain.jpg`), credited under the figure | sonoff.tech, product page (`/en-us/products/sonoff-dongle-max-zigbee-thread-poe-dongle-dongle-m`); terms of use, §5 (personal and informational use, no commercial reuse without consent) and no press kit found: a plain product shot, credited, to be confirmed by the maintainer | 2026-12-11 |
| What Solite does and does not do                                                                                                                                    | Solite's living spec (`docs/living-spec/README.md`), release 0.14.0                                                                                                                                                                                                                 | 2026-12-07 |
| What the coupling does                                                                                                                                              | Sowel manual, `docs/user/annexes.md`                                                                                                                                                                                                                                                | 2026-12-07 |

The price is written « about 43 $ » in both languages (the store sells in dollars). The maintainer may prefer a euro
figure: it then needs its own source and date.

## Wording

- The rules of spec 209 apply to Solite as to Sowel: no « unique », no « sandboxed », no « no network traffic ».
- Solite's recipe proposals are true today (Solite spec 063): « it proposes », not « it will propose ».
- No device count that ages: « a list of tested models », linked to the list in Solite's living spec.
- « Preview » / « Aperçu » is a badge, not amber (amber means « on, running now »).

## Requirements

- Copy in `en.ts` and `fr.ts` only, typed by `SiteCopy`; `npm run lint:i18n` covers the new keys.
- The Solite page has its metadata, canonical, hreflang pair, Open Graph tags, and is in the sitemap.
- Screenshots: the Solite room inside Sowel (the head shows the dongle's photo, not Solite's pages); Solite's pages shot on the Mac host with a simulated radio (`solite-host --sim`, a synthetic
  scenario), one per language; the Sowel room is the manual's `annex-runs-on-box-{fr,en}.png` (shot on the
  anonymised showroom, whose names are French in both languages). No real home's names. WebP, sized as the existing ones.
- No third-party request: the drawings are inline SVG, the images are served from the site.
