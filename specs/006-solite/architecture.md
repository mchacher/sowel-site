# Spec 006: Solite, architecture

## Content

- `src/content/types.ts`: `SiteCopy` gains `ways` (id, eyebrow, title, titleAccent, lead, three cards, `thread`)
  and `solite` (meta, badge, head, does, doesNot, withSowel, install, privacy; each with its title, body or items,
  links and images as `Img`). A card is `{ kind, title, who, facts, badge?, link }`, `kind` being `server`, `dongle`
  or `both`. `nav` gains `solite: Link`; the footer's links gain it too.
- `src/content/en.ts`, `fr.ts`: the copy. External URLs as constants beside `REPO` and `DOCS`:
  `SOLITE_REPO = "https://github.com/mchacher/solite"`, its README anchor `#install-from-a-release`, its
  `/releases`, and the manual's `user/annexes/`.
- Images in `public/img/{fr,en}/solite/`: `home.webp` (Solite's home page) and `in-sowel.webp` (a Solite room in
  Sowel, from the manual's `annex-runs-on-box-{fr,en}.png`).

## Rendering

- `src/components/Ways.astro`: the section, three cards in a grid (one column on a phone), a drawing per `kind` in
  inline SVG drawn with the site's tokens, the badge in a neutral chip (not amber). Inserted in `Page.astro` after
  `Hero`. Its anchor is added to `nav.links` and to `SectionNav`; `Header.astro` filters it out of its links.
- `src/components/SolitePage.astro`: the Solite page in `Base.astro` with `Header` and `Footer`; reuses
  `SectionTag`, `Accent`, `Icon`, `ProductWindow` (the screenshots) and the existing section styles. No new script.
- Routes: `src/pages/fr/solite/index.astro`, `src/pages/en/solite/index.astro`.
- `Header.astro`: the `nav.solite` link, `aria-current="page"` on the Solite page. On the Solite page, the section
  links point to the home page's anchors (`/fr/#rooms`), as they already do from an article.
- `Footer.astro`: the link.
- `src/pages/sitemap.xml.ts`: the pair `{ en: "/en/solite/", fr: "/fr/solite/" }`.

## Checks

- `scripts/check-i18n-parity.mjs`: nothing to add (it walks `SiteCopy`).
- `scripts/lib/html.mjs`: `checkPage` accepts a `product` page (no exergue, hreflang to its twin); a
  `checkWays(html)` finds the three cards, each with one link, the Solite one carrying the badge.
- `scripts/check-built-html.mjs`: checks both Solite pages, the `#ways` section on both home pages, the header link
  on every page, and the sitemap pair.
- `scripts/html.test.mjs`: tests of `checkWays` and of the `product` page kind.
- `scripts/check-links.mjs` already checks internal links and anchors (`#avec-sowel`, `#with-sowel`).

## Docs

- `CLAUDE.md`, « What this is »: the site presents Sowel in two forms, Sowel and Solite; the table of repositories
  gains `solite`.
