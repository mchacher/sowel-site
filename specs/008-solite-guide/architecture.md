# Spec 008: Solite guide, architecture

- Content: `src/content/solite-guide/<slug>.{en,fr}.ts`, typed with the tutorials' block types (steps, commands,
  callouts, tables, images); `src/content/solite-guide/index.ts` lists the pages in order with both slugs.
- Rendering: the tutorial page component reused with a « Solite » tag (or a thin wrapper), and a
  `SoliteGuideIndex.astro` for the index.
- Routes: `src/pages/en/solite/guide/index.astro`, `[slug]/index.astro`, and the French twins; sitemap pairs.
- Docs menu (`Header.astro`): a « Solite » group after « Manual ».
- Images: `public/img/{en,fr}/solite/guide/*.webp`.
- Checks: `check-i18n-parity` covers the new content files; `check-built-html` checks the index and each page
  (hreflang twin, sitemap); `check-links` checks every internal link and anchor.
