# Proposal

## Why

Q reported on 2026-11-30 that test persons find the site hard to understand: they miss the idea
behind it, and they do not see how to use a vote's page, how to add a characteristic or what
the sliders do. The guide ("Lesehilfe") was written as a reference. It states the rules but
does not show them at work, and it explains nothing about the controls. Q asked for a guide that
helps more and reads more humanly, with an example: the CO2 law of 2021 with the limit "65 Jahre
und älter" up to 19.20%
(`/de/votes/6440/#age-65=-19.20`).

## What Changes

- The guide opens with three new sections, before the reference sections:
  - "Worum es geht": the site's question in plain words.
  - "Ein Beispiel: das CO2-Gesetz": the law failed with 48.41% yes. The 1'061 of 2'105
    municipalities where at most 19.20% of the residents are 65 or older would have accepted it
    with 50.35%. A link opens that page with that selection.
  - "So gehen Sie vor": the steps on a vote's page, as a numbered list. Choose a vote, add a
    characteristic, drag the two points of its slider, add more, click a municipality, and go
    back to the real result.
- "Das echte Ergebnis" and the rules of "Gemeinden auswählen" merge into one section, "So lesen
  Sie das Ergebnis". The sentence on the page's address moves to "So gehen Sie vor".
- "Was die Auswahl nicht zeigt" explains "municipalities, not people" with the example: the
  result does not mean that young people voted yes.
- In the reference sections, the Swiss abroad section and the paragraph on the six
  characteristics with logarithmic tracks are reworded in plainer words. Their facts do not
  change. The other reference paragraphs and the sources stay as they are.
- The guide has nine sections instead of seven, in German, French and Italian.
- The example's figures stand in the texts. A unit test recomputes them from the data files, so
  a change of the data that moves them fails the test.
- Added after the verification of 2026-12-01, at Q's request ("Fix all"):
  - The example's link is drawn as the site's buttons, so that it stands out from the text.
  - In a browser without scripts, a vote's page says that it shows only the real result. It no
    longer says that the characteristics are loading, shows no empty place for a selection's
    result, and hides the panel of characteristics.
  - The language switch links to the pages' addresses as written, with their final slash, as
    the interface-languages capability already says. So does the example's link.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `limits`: a vote's page in a browser without scripts.
- `reading-guide`: the page's sections and their order, the real result and the selection's
  rules in one section, what a selection does not show, the Swiss abroad, the characteristics'
  tracks and the sentence on sharing a selection. New requirements cover what the site is
  about, the example and the steps of a vote's page.

## Impact

- `app/src/lib/texts/index.ts`, `de.ts`, `fr.ts`, `it.ts`: the guide's texts and the type of a
  section, which may hold a numbered list of steps and a link.
- `app/src/routes/[lang]/guide/+page.svelte`: the new sections, the list and the example's link.
- A new module in `app/src/lib/` holds the example (vote 6440 and its selection) and is used by
  the page and the test. The unit test recomputes the example from the data files.
- `app/e2e/guide.spec.ts`: the sections, the quoted sentences, and the example's link opened.
- `investigations/limits.md`: the example's figures, with the script that computes them.
- From the verification: `app/src/routes/[lang]/+layout.svelte` (the switch's addresses, and the
  style that hides without scripts what waits for one), `Limits.svelte`,
  `CharacteristicsPanel.svelte` and the vote's `+page.svelte`, `app/vite.config.ts` (the
  prerenderer and a selection after `#`), `app/e2e/limits.spec.ts` and `languages.spec.ts`.
- No data, no calculation, no dependency. The start page and the comparison do not change.

The change is off-roadmap: Q asked for it after the test persons' feedback. It gets its own row
in `docs/roadmap.md`.

## Non-goals

- No hint, tour or example on the start page or on a vote's page itself, with scripts, even
  though the test persons got lost there. That would be a separate change once the guide has been tried (see
  design, Open Questions).
- No pictures or screenshots in the guide (Q, 2026-11-30).
- One example only. There is no second one for the cantonal majority (Q, 2026-11-30).
- No change to the sources, the facts of the reference sections or the sentence at the limits.
