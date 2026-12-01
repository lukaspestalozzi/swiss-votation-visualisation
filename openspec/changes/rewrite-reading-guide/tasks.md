# Tasks

## 1. The example's figures

- [x] 1.1 `investigations/limits/reference_selections.py`: the example as a named selection:
  vote 6440, `age-65` with its upper bound at the step nearest 19.20% and the Swiss abroad
  counted. `investigations/limits.md`: answer 9, "The guide's example", with the figures and the
  new lines of "Output". Verify: `python3 investigations/limits/reference_selections.py` prints
  48.41% rejected, 1061 of 2105, the bound 1920 and 50.35% passed. These are the figures of the
  design's table.

## 2. The example in the app

- [x] 2.1 `app/src/lib/guide-example.ts`: the vote's id and the hash `age-65=-19.20` (design,
  decision 5). Write a unit test that recomputes the four figures from the data files with
  `characteristics.ts`, `limits.ts`, `selection.ts` and the calculation. It checks that each
  language's example section holds each figure as `format.ts` writes it, and that the two
  verdicts are rejected and passed. Write it before the texts. Verify: `pnpm --filter app exec
  vitest run src/lib/guide-example.test.ts` fails on the missing texts, then passes after 3.1.

## 3. The texts and the page

- [x] 3.1 `texts/index.ts`: `GuideSection` with optional `steps`, `link` and `after` (decision
  7). In `de.ts`, `fr.ts` and `it.ts`, the guide's sections as the design gives them. The steps
  are built from the controls' constants (decision 6), and the French texts take the
  Confederation's spaces. Verify: `pnpm run check` passes; `pnpm run test` passes, including the
  French spaces' test and `guide-example.test.ts`.
- [x] 3.2 `guide/+page.svelte`: the list as `<ol>` in the paragraphs' size, and the example's link
  from `guide-example.ts` through `resolve` plus the hash, at least 44 pixels high on a touch
  screen. Verify: `pnpm run build`, then open `/de/guide/` and follow the link. The vote's page
  shows "Mit Ihrer Auswahl: Angenommen, 50.35%".

## 4. The browser tests

- [x] 4.1 `app/e2e/guide.spec.ts`: the nine headings; the scenarios of the spec delta, one test
  at a time (what the site is about, the example and its link in three languages, the steps and
  their controls' names, the real result, the rule, municipalities not people, the Swiss abroad,
  the characteristics' sliders, the sentence on the address); the reworded French and Italian
  sentences; nine sections in the width test; the link's height on a touch screen. Verify: each
  test fails against the old guide where it should, and `pnpm run build && pnpm --filter app exec
  playwright test e2e/guide.spec.ts --trace off` passes.
- [x] 4.2 The rest of the browser tests that open the guide: site-style (contrast, width),
  small-screens (360 pixels), languages, interface-languages ("apparaît au-dessous : « Avec
  votre sélection »" is kept). Verify: `pnpm run test:e2e` passes in full.

## 5. Docs

- [x] 5.1 `pipeline/README.md`: after an update that changes the list of municipalities, if
  `guide-example.test.ts` fails, update the example's figures in the three texts and
  `investigations/limits.md`, 9. `docs/roadmap.md`: a row for this change, off-roadmap.
  `CLAUDE.md`: the guide's lines in the code map (`+page.svelte`, `texts/`), the new
  `guide-example.ts` and its test, and `guide.spec.ts`. Verify: `./scripts/verify-local.sh`
  passes in full.

## 6. From the verification (Q, 2026-12-01: "Fix all")

- [x] 6.1 The example's link drawn as a button (decision 9), and its address with the final
  slash (decision 11), with `handleMissingId` in `app/vite.config.ts`. Browser test in
  `guide.spec.ts`: the address and the look. Verify: the test fails on the build before and
  passes after.
- [x] 6.2 Without scripts (decision 10): `NEEDS_SCRIPT` in three languages, the `<noscript>`
  style of the layout, `needs-script` on the limits' loading message, the place and the panel,
  and the notice in the limits. Browser tests in `limits.spec.ts`, with and without scripts.
  Verify: they fail before and pass after.
- [x] 6.3 The switch's addresses with the final slash (decision 11). Browser tests in
  `languages.spec.ts`: a new one over the four kinds of page and the hash, and the two that
  allowed either form now ask for the slash. Verify: they fail before and pass after.
- [x] 6.4 `CLAUDE.md`: the layout, `Limits.svelte`, `CharacteristicsPanel.svelte`, the vote's
  page, `vite.config.ts` and the three spec files of the tests. Verify:
  `./scripts/verify-local.sh` passes in full.

## Workflow follow-up

- Q looks at the preview on the phone (`node scripts/preview.mjs`, the Artifact of CLAUDE.md,
  "The preview") before the merge.
- Verify the change, then archive it, and set its row in `docs/roadmap.md` to done.
