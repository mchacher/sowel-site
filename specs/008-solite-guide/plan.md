# Spec 008: Solite guide, plan

1. Read the facts (Solite's living spec, README, `docs/release.md`, its UI strings; Sowel's `docs/user/annexes.md`).
2. Content files, English then French, the quick start first; the index; routes; Docs menu; links from the Solite
   page and the installer.
3. Screenshots on the Mac host (sim), at most four per language.
4. `npm run validate`; screenshots of the rendered guide (desktop and phone, light and dark).
5. Agent review (facts against the living spec, wording rules, both languages).

## Test plan

| Module              | Scenario                               | Expected                                  |
| ------------------- | -------------------------------------- | ----------------------------------------- |
| `check-i18n-parity` | a guide page in one language only      | fails                                     |
| `check-built-html`  | built site                             | index and eight pages per language, twins |
| `check-links`       | built site                             | every internal link and anchor resolves   |
| By hand             | desktop and phone, light and dark      | steps and tables readable on a phone      |
| Agent review        | each fact against Solite's living spec | no claim the box does not do today        |
