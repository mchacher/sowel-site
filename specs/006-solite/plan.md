# Spec 006: Solite, plan

1. The French copy of the section and the page, reviewed by the maintainer on the rendered page.
2. Screenshots: Solite's home page on the Mac host (`solite-host --sim scenarios/garage.json --serve`), French and
   English; the Sowel room from the manual's `annex-runs-on-box-{fr,en}.png`. Converted to WebP.
3. Types, the `ways` and `solite` copy (English, then French), `Ways.astro`, `SolitePage.astro`, routes, header,
   footer, sitemap, checks and their tests. `CLAUDE.md`.
4. `npm run validate`, screenshots of the rendered site (desktop and phone, light and dark), agent review, PR.
5. In the Solite repository, two lines in the roadmap's inbox: a user manual for Solite alone, and a browser
   flasher hosted on the site (the condition to drop « Preview »).

## Test plan

| Module                    | Scenario                                                     | Expected                                                                                     |
| ------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `check-i18n-parity`       | a `ways` or `solite` key in one language only                | fails                                                                                        |
| `html.test` `checkWays`   | a home page with three cards, one link each, badge on Solite | passes; with two cards, or no badge, fails                                                   |
| `html.test` `checkPage`   | a `product` page without its hreflang twin                   | fails                                                                                        |
| `check-built-html`        | the built site                                               | both Solite pages valid, `#ways` on both home pages, header link everywhere, sitemap pair    |
| `check-links`             | the built site                                               | `/fr/solite/#avec-sowel` and `/en/solite/#with-sowel` resolve                                |
| `check-external-requests` | the built site                                               | no request to another host (inline SVG, local images)                                        |
| By hand                   | desktop and phone, light and dark                            | the three cards readable on a phone; the badge not amber; the language switch keeps the page |
