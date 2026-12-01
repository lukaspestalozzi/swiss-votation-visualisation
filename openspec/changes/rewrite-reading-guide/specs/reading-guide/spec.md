## ADDED Requirements

### Requirement: What the site is about

The section "Worum es geht", the guide's first, SHALL say in plain words the question the site
asks: how a vote would have ended had only some of the municipalities voted. It SHALL give
examples of such a part, and say that the visitor chooses the municipalities and that the result
is recalculated at once by the rules of the vote day.

#### Scenario: The question first

- **WHEN** a visitor opens `/de/guide/`
- **THEN** the first section after the heading is "Worum es geht"
- **AND** it says "Wie wäre eine Abstimmung ausgegangen, wenn nur ein Teil der Gemeinden
  abgestimmt hätte?" and "Sie legen fest, welche Gemeinden zählen."

#### Scenario: In French and Italian

- **WHEN** a visitor opens `/fr/guide/` and `/it/guide/`
- **THEN** the first section is "De quoi s'agit-il ?" and "Di che cosa si tratta", each
  saying that the visitor decides which municipalities count ("C'est vous qui décidez quelles
  communes comptent.", "È Lei a decidere quali Comuni contano.")

### Requirement: The example

The section "Ein Beispiel: das CO2-Gesetz" SHALL tell one selection of one vote: the
optional referendum of 2021-06-13 on the CO2 law (id 6440), with one limit on "65 Jahre und
älter" whose upper bound is 19.20%. It SHALL give the official yes share, the number of
municipalities that remain and the selection's yes share and verdict, and link to the vote's
page with that selection in its address, in the guide's language. A change of the data files
that moves a figure SHALL fail the unit tests.

#### Scenario: Where the figures come from

- **GIVEN** the data files written by the pipeline's `update`: the BFS's results of vote 6440
  and STATPOP's population of the end of 2020, on the list of municipalities of 2026-01-01
- **WHEN** the example's figures are recomputed from them
- **THEN** they are the figures the section states

#### Scenario: The example on 2026-11-30

- **GIVEN** the data files of 2026-11-30
- **WHEN** a visitor opens `/de/guide/`
- **THEN** the section "Ein Beispiel: das CO2-Gesetz" says that the law failed with 48.41% yes,
  that 1'061 of 2'105 municipalities have at most 19.20% residents of 65 or older, and that with
  them alone it would have passed with 50.35% yes (`investigations/limits.md`, 9)

#### Scenario: The link opens the example

- **WHEN** a visitor opens `/de/guide/` and follows "Das Beispiel ansehen"
- **THEN** the page `/de/votes/6440/#age-65=-19.20` opens
- **AND** its result "Mit Ihrer Auswahl" says "Angenommen" with 50.35%, and its count says
  "In der Auswahl: 1'061 von 2'105 Gemeinden mit eigenem Ergebnis."

#### Scenario: The link in French and Italian

- **WHEN** a visitor opens `/fr/guide/` and `/it/guide/`
- **THEN** the example's link, "Voir l'exemple" and "Vedere l'esempio", opens
  `/fr/votes/6440/#age-65=-19.20` and `/it/votes/6440/#age-65=-19.20`

#### Scenario: Figures that no longer hold

- **GIVEN** data files in which vote 6440, the population of the end of 2020 or the list of
  municipalities give another yes share, another count or another bound at the step nearest
  19.20%
- **WHEN** the unit tests run
- **THEN** a test fails and names the figure the guide states and the one the data give

### Requirement: The example's link

The example's link SHALL stand out from the guide's text: it SHALL stand in a paragraph of its
own, drawn as the site's buttons, with a border and no underline. Its address SHALL be the vote's
page as written, with its final slash, followed by the selection after `#`.

#### Scenario: The link drawn as a button

- **WHEN** a visitor opens `/de/guide/`
- **THEN** "Das Beispiel ansehen" links to `/de/votes/6440/#age-65=-19.20`, with a border of one
  pixel in the colour of the buttons' borders and no underline

### Requirement: The steps on a vote's page

The section "So gehen Sie vor" SHALL give, as a numbered list, the steps on a vote's page, each
naming its control as the page labels it: choose a vote on the start page; add a characteristic
with "Merkmal hinzufügen"; drag the two points of its slider, the bars above it showing how the
municipalities are spread; add further characteristics; click or tap a municipality on the map
to see its characteristics and its mark on every slider; and leave the selection with "Zurück
zum echten Ergebnis".

#### Scenario: The steps in German

- **WHEN** a visitor opens `/de/guide/`
- **THEN** the section "So gehen Sie vor" holds a numbered list of six steps
- **AND** they name "Merkmal hinzufügen", "65 Jahre und älter" and "Zurück zum echten Ergebnis"
- **AND** one says "Es zählen nur die Gemeinden, deren Wert zwischen den beiden Punkten liegt."

#### Scenario: The controls' names in French and Italian

- **WHEN** a visitor opens `/fr/guide/` and `/it/guide/`
- **THEN** the steps name "Ajouter une caractéristique" and "Retour au vrai résultat", and
  "Aggiungere una caratteristica" and "Tornare al risultato reale", as the vote's page labels them

## MODIFIED Requirements

### Requirement: The page "Lesehilfe"

The build SHALL write a page at `/guide/`, headed "Lesehilfe", with the link "Alle Abstimmungen"
to the start page, and these sections in this order, each under its heading: "Worum es geht",
"Ein Beispiel: das CO2-Gesetz", "So gehen Sie vor", "So lesen Sie das Ergebnis", "Was die
Auswahl nicht zeigt", "Auslandschweizerinnen und Auslandschweizer", "Gemeinden ohne eigenes
Ergebnis oder ohne Angabe", "Die Merkmale" and "Quellen".

#### Scenario: The page and its sections

- **WHEN** a visitor opens `/guide/`
- **THEN** the page's heading is "Lesehilfe", it links to the start page with "Alle
  Abstimmungen", and it shows the nine headings in this order

### Requirement: The real result

The section "So lesen Sie das Ergebnis" SHALL say that the figures and the verdicts at the top of
a vote's page are the official result, and that a recalculated result appears below them, under
"Mit Ihrer Auswahl", only while municipalities are selected.

#### Scenario: The official result first

- **WHEN** a visitor opens `/guide/`
- **THEN** the section "So lesen Sie das Ergebnis" says "Oben auf der Seite einer Abstimmung steht
  ihr amtliches Ergebnis."

#### Scenario: Where the selection's result stands

- **WHEN** a visitor opens `/de/guide/`, `/fr/guide/` and `/it/guide/`
- **THEN** the section says that the second result stands below the first: in German "Erst wenn
  Sie Gemeinden auswählen, steht darunter ein zweites, neu berechnetes Ergebnis: «Mit Ihrer
  Auswahl».", and neither "daneben", "à côté" nor "accanto"

### Requirement: How a selection works

The section "So lesen Sie das Ergebnis" SHALL say: the selection's result counts only the votes
of the municipalities in the selection, by the same rules as the real one, the majority of the
voters and, where the vote needs it, of the cantons; the others are dark grey on the map; a
canton with no municipality left has no cantonal vote, so fewer cantonal votes make the
majority; and when nothing remains, the vote fails. The section "So gehen Sie vor" SHALL say
that with several characteristics a municipality counts only when it lies between the points of
every one.

#### Scenario: The rule in plain words

- **WHEN** a visitor opens `/guide/`
- **THEN** the section "So lesen Sie das Ergebnis" says "Ein Kanton, in dem keine Gemeinde übrig
  ist, hat keine Standesstimme." and "dunkelgrau"
- **AND** the section "So gehen Sie vor" says "Eine Gemeinde zählt dann nur, wenn sie bei jedem
  Merkmal zwischen den Punkten liegt."

### Requirement: What a selection does not show

The section "Was die Auswahl nicht zeigt" SHALL say, with the example, that a selection keeps or
sets aside whole municipalities with all their votes, so that it shows how municipalities voted
and not how the people with a characteristic voted, and that it is no forecast.

#### Scenario: Municipalities, not people

- **WHEN** a visitor opens `/guide/`
- **THEN** the section "Was die Auswahl nicht zeigt" says "Das Beispiel heisst nicht, dass die
  Jungen Ja gestimmt haben.", "Die Auswahl behält oder streicht ganze Gemeinden mit allen ihren
  Stimmen." and "Die Auswahl zeigt also, wie bestimmte Gemeinden gestimmt haben, nicht bestimmte
  Menschen."
- **AND** it says "keine Prognose"

### Requirement: The Swiss abroad explained

The section "Auslandschweizerinnen und Auslandschweizer" SHALL say that 11 or 12 cantons count
their votes apart, from 1.0% to 1.6% of the valid votes, that they live in no municipality and
so are not on the map and have no characteristics, and that the switch counts them only in a
canton where a municipality remains.

#### Scenario: The switch explained

- **WHEN** a visitor opens `/guide/`
- **THEN** the section says "Sie zählen nur in einem Kanton, in dem noch eine Gemeinde übrig ist."
  (`investigations/limits.md`, 1)

### Requirement: The characteristics explained

The section "Die Merkmale" SHALL say that a vote takes the population, the jobs, the cattle and
the farms of the last year before its day, or the newest published before that, the last National
Council election before it, the census of 2000 and the area of 2026; that jobs count where the
workplace is; that a limit compares a value as the panel writes it; and that the sliders of the
six characteristics whose values span very small to very large take fine steps at small values
and coarse ones at large values.

#### Scenario: The dates of the figures

- **WHEN** a visitor opens `/guide/`
- **THEN** the section "Die Merkmale" names "Volkszählung 2000" and says that the sliders of
  "Einwohner", "Einwohner je km²", "Arbeitsplätze je 100 Einwohner", "Fläche", "Rinder je
  Einwohner" and "Landwirtschaftsbetriebe je 1'000 Einwohner" take "bei kleinen Werten feine
  Schritte und bei grossen grobe"

#### Scenario: What the jobs count

- **WHEN** a visitor opens `/de/guide/`
- **THEN** the section "Die Merkmale" says "Arbeitsplätze sind die Beschäftigten der Betriebe in
  der Gemeinde, wo immer diese wohnen." and "Sind die Zahlen des letzten Jahres noch nicht
  veröffentlicht, gelten die neuesten davor."

### Requirement: Sharing a selection explained

The section "So gehen Sie vor" of the guide SHALL end with the sentence "Die Adresse der Seite
hält Ihre Auswahl fest: Wer sie öffnet, sieht dieselbe Auswahl." (the `share-link` capability),
followed by a sentence on the comparison.

#### Scenario: The sentence in the guide

- **WHEN** a visitor opens `/de/guide/`
- **THEN** the paragraph after the steps of "So gehen Sie vor" begins with "Die Adresse der Seite
  hält Ihre Auswahl fest: Wer sie öffnet, sieht dieselbe Auswahl."
