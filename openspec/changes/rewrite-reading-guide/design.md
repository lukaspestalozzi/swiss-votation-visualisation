# Design

## Context

The guide (`app/src/routes/[lang]/guide/+page.svelte`) renders `GUIDE_SECTIONS` of the texts:
a heading and plain paragraphs per section, then the sources. It has no list, and its only link
is the one to `data/sources.json`. Its seven sections state rules ("Eine Grenze legt für ein
Merkmal einen unteren und einen oberen Wert fest.") but never say which button to press, and
they show no case. The test persons missed the idea, and they did not see how to add a
characteristic or use the sliders.

The example, measured on the published site on 2026-11-30 (data files of that day), at
`/de/votes/6440/#age-65=-19.20`:

| | Real result | With the selection |
|---|---|---|
| Yes share | 48.41% (1'568'032 : 1'671'210) | 50.35% (904'779 : 892'059) |
| Verdict | Abgelehnt | Angenommen |
| Municipalities | 2'105 with a result of their own | 1'061 of 2'105 |
| Limit | | "65 Jahre und älter (Ende 2020): von 5.81% bis 19.20%" |

An optional referendum, so only the majority of the voters counts. The Swiss abroad are counted
(the switch's default). The task list puts these figures into `investigations/limits.md` as
answer 9, with `reference_selections.py`, which computes them apart from the app, as it does
for the other named selections.

## Goals / Non-Goals

**Goals:**

- A first-time visitor learns the idea from the first section and sees it at work in the second.
- The steps name the controls exactly as the vote's page labels them.
- The example's figures cannot go stale silently.

**Non-Goals:**

- Changes to the vote's page, the start page or the comparison. The proposal's non-goals give
  the reasons.

## Decisions

1. **Story first** (Q, 2026-11-30). The three new sections come first, then "So lesen Sie das
   Ergebnis" and "Was die Auswahl nicht zeigt", then the reference sections that stay (Swiss
   abroad, missing figures, characteristics, sources). Alternatives: keep the seven sections,
   reword them and add an example section, which keeps the reference style that confused the
   test persons; or turn the guide into a FAQ, which splits the walk-through into unconnected
   answers.

2. **One example, the CO2 law** (Q, 2026-11-30). It is Q's link. A rejection turns into an
   acceptance with about half of the municipalities, and "younger municipalities" invites the
   wrong reading ("the young voted yes"), which "Was die Auswahl nicht zeigt" can then correct
   on a case the reader has just seen. Alternative: a second example for the cantonal majority.
   Not now: the rule is stated in "So lesen Sie das Ergebnis".

3. **No pictures** (Q, 2026-11-30). Screenshots would have to be redone for three languages,
   two colour schemes and every change of the look. The link opens the real page instead.

4. **The figures are written in the texts and checked by a unit test.** The texts state
   48.41%, 1'061 of 2'105, 19.20% and 50.35%. A unit test computes them from the data files
   with the app's own modules: the track of `age-65` for the vote's date, the step nearest
   19.20%, the municipalities that remain, and the result. It then checks that each language's
   example section contains each figure as `format.ts` writes it, and that the verdicts are
   "rejected" and "passed". When an update moves a figure, the test fails and names it.
   Alternative: compute the figures at build time and insert them into the texts. The guide
   would then never be stale, but the story might turn false without anyone noticing: if the
   selection's verdict flipped back to "rejected", the sentence "Dann wäre das Gesetz angenommen
   worden" would still be printed. A failing test makes a person reread the story.

5. **The example lives in one place.** A small module, `app/src/lib/guide-example.ts`, holds the
   vote's id, 6440, and the part after `#`, `age-65=-19.20`. The page builds the link from it
   with `resolve('/[lang]/votes/[id]', …)` plus the hash, and the unit test reads the same
   values. The key `age-65` is the same in every language (spec share-link).

6. **The steps quote the page's own labels.** In each texts file, the steps are built from the
   constants of the controls they name (`ADD_LIMIT`, `BACK_TO_REAL`, the limits' heading and
   the name of `age-65`). A renamed control then renames itself in the guide too. Today
   `REMOVE_LIMIT` and `WITH_SELECTION` are already constants. The others become constants in the
   same way.

7. **A section may hold a numbered list and a link.** `GuideSection` gains two optional parts:
   `steps` (rendered as `<ol>` after the paragraphs) and `link` (the example's link, rendered
   as a paragraph of its own after the paragraphs). After either part, `after` holds further
   paragraphs. Only the example section uses `link`, and only "So gehen Sie vor" uses `steps`.
   The list keeps the paragraphs' size and line height. On a touch screen the link is at least
   44 pixels high, like the link to the explanations (`VoteSummary.svelte`).

8. **Wording.** Short sentences, the reader addressed as "Sie" / "vous" / "Lei" as everywhere
   on the site, the Confederation's terms of `investigations/languages.md`, and the French
   spaces of the interface-languages capability. Texts not listed below stay as they are. The
   German draft went through a humanizer pass. It found no machine-made phrases; two sentences
   were changed (the first sentence, and the sentence on the comparison, which repeated
   "dieselbe Auswahl").

9. **The example's link drawn as a button** (Q, 2026-12-01, after the verification). Drawn
   as an ordinary link, underlined in the text's colour, it read as one more link of the text.
   It now has the look of the site's buttons: a border of one pixel in `--border`, round
   corners of 4 pixels, its text in the weight 600 and without an underline. Pointed at, the
   border doubles, as a link's underline thickens. It stays a link, since it opens a page.
   Alternative: an arrow after the text, which assistive technology would read as part of the
   link's name.

10. **A vote's page without scripts** (Q, 2026-12-01, after the verification). Without
    scripts, the page said "Die Merkmale werden geladen …" in the limits and in the panel,
    which never ended, and showed the empty place of the selection's result, which promised a
    result no one could get. The layout now holds `<noscript><style>` with a class,
    `needs-script`, that hides whatever has it: the limits' loading message, the place of the
    selection's result and the whole panel. The rule takes `!important`, since a component's own
    rule for such an element, the place's `display: flex`, is more specific than one class. In
    the limits a `<noscript>` paragraph says that the page shows only the real result and how
    to choose municipalities. Alternatives: a sentence in the guide only, which a visitor
    without scripts on a vote's page would not see; or a notice at the top of every page,
    where the start page and the guide work without scripts and need none.

11. **The addresses end with "/"** (Q, 2026-12-01, after the verification). `resolve` gives a
    page's path without its final slash, though every page is written as `<path>/index.html`
    (`trailingSlash: 'always'`). Within the app this does not matter, since the client's
    router finds the page either way. The language switch, though, loads its page anew, and
    GitHub Pages answers an address without its slash with a redirect. The switch now links to
    `<path>/` with the hash after it, as the interface-languages capability already says
    ("linked to `/de/` and `/de/guide/`"), and so does the example's link. With the slash the
    prerenderer recognises the example's page and looks there for an element whose id is the
    hash, `age-65=-19.20`. `vite.config.ts` lets it pass a hash that holds `=`, which is a
    selection (share-link), and fails on any other missing id, as before. The other links of the
    app keep their form, since the client's router opens them. Alternative: a slash after every
    `resolve`, which changes a dozen links that work, for the same pages.

### The texts

French and Italian are shown with plain spaces. In `fr.ts` they take the Confederation's no-break
and narrow spaces. "→ link" marks the example's link. "(unchanged)" marks paragraphs kept word
for word.

**German**

*Worum es geht*

- Bei einer Volksabstimmung zählen die Stimmen aus allen Gemeinden. Diese Website stellt eine
  Was-wäre-wenn-Frage: Wie wäre eine Abstimmung ausgegangen, wenn nur ein Teil der Gemeinden
  abgestimmt hätte? Zum Beispiel nur die Städte, nur die Gemeinden mit vielen Jungen oder nur
  jene, in denen eine bestimmte Partei stark ist.
- Sie legen fest, welche Gemeinden zählen. Die Seite rechnet das Ergebnis sofort neu, nach
  denselben Regeln wie am Abstimmungstag. So sehen Sie, wo eine Vorlage ihre Stimmen geholt hat
  und ob sie ohne bestimmte Gemeinden anders ausgegangen wäre.

*Ein Beispiel: das CO2-Gesetz*

- Am 13. Juni 2021 lehnte die Schweiz das CO2-Gesetz knapp ab, mit 48.41% Ja.
- Nehmen wir an, nur die jüngere Hälfte der Gemeinden hätte abgestimmt: die 1'061 von 2'105
  Gemeinden, in denen höchstens 19.20% der Einwohner 65 Jahre oder älter sind. Dann wäre das
  Gesetz angenommen worden, mit 50.35% Ja.
- → Das Beispiel ansehen
- Auf der Seite steht oben das echte Ergebnis, darunter das neue: «Mit Ihrer Auswahl». Auf der
  Karte sind die anderen Gemeinden dunkelgrau, sie zählen nicht mit. Ziehen Sie den rechten
  Punkt des Reglers bei «65 Jahre und älter», und Karte und Ergebnis folgen sofort.

*So gehen Sie vor*

1. Wählen Sie auf der Startseite eine Abstimmung.
2. Drücken Sie bei «Gemeinden auswählen» auf «Merkmal hinzufügen» und wählen Sie ein Merkmal,
   zum Beispiel «65 Jahre und älter». Merkmale beschreiben die Gemeinden: wie viele Menschen
   dort wohnen, wie alt sie sind, welche Parteien sie wählen und mehr.
3. Unter dem Merkmal erscheint ein Regler mit zwei Punkten. Die Balken darüber zeigen, wie viele
   Gemeinden bei welchem Wert liegen. Ziehen Sie die Punkte: Es zählen nur die Gemeinden, deren
   Wert zwischen den beiden Punkten liegt.
4. Fügen Sie weitere Merkmale hinzu, wenn Sie wollen. Eine Gemeinde zählt dann nur, wenn sie bei
   jedem Merkmal zwischen den Punkten liegt.
5. Klicken oder tippen Sie auf eine Gemeinde der Karte, um ihre Merkmale zu sehen. Ihr Wert ist
   dann auf jedem Regler markiert.
6. Mit «Zurück zum echten Ergebnis» heben Sie die Auswahl wieder auf.

- Die Adresse der Seite hält Ihre Auswahl fest: Wer sie öffnet, sieht dieselbe Auswahl. Unter
  «Vergleichen» wenden Sie eine Auswahl auf zwei Abstimmungen an.

*So lesen Sie das Ergebnis*

- Oben auf der Seite einer Abstimmung steht ihr amtliches Ergebnis. Erst wenn Sie Gemeinden
  auswählen, steht darunter ein zweites, neu berechnetes Ergebnis: «Mit Ihrer Auswahl». Das
  echte bleibt stehen.
- Das neue Ergebnis zählt nur die Stimmen der Gemeinden in der Auswahl, nach denselben Regeln
  wie das echte: Es braucht das Volksmehr und, wo die Vorlage es verlangt, das Ständemehr. Die
  Gemeinden ausserhalb der Auswahl sind auf der Karte dunkelgrau.
- Ein Kanton, in dem keine Gemeinde übrig ist, hat keine Standesstimme. Für das Ständemehr
  braucht es dann weniger Standesstimmen. Bleibt gar keine Gemeinde übrig, ist die Vorlage
  abgelehnt.

*Was die Auswahl nicht zeigt*

- Das Beispiel heisst nicht, dass die Jungen Ja gestimmt haben. Die Auswahl behält oder streicht
  ganze Gemeinden mit allen ihren Stimmen. Auch in den jüngeren Gemeinden stimmen über
  65-Jährige, und ihre Stimmen zählen mit.
- Die Auswahl zeigt also, wie bestimmte Gemeinden gestimmt haben, nicht bestimmte Menschen. Und
  sie ist keine Prognose: Wie eine andere Abstimmung ausgeht, sagt sie nicht.

*Auslandschweizerinnen und Auslandschweizer*

- 11 oder 12 Kantone zählen die Stimmen ihrer Auslandschweizerinnen und Auslandschweizer
  getrennt; das sind 1.0% bis 1.6% der gültigen Stimmen. Diese Stimmberechtigten wohnen in
  keiner Gemeinde. Darum stehen sie nicht auf der Karte, und es gibt zu ihnen keine Merkmale.
- (unchanged) Der Schalter «Auslandschweizerinnen und Auslandschweizer mitzählen» …

*Gemeinden ohne eigenes Ergebnis oder ohne Angabe*: (unchanged)

*Die Merkmale*: the first two paragraphs unchanged; the third:

- Eine Grenze vergleicht die Werte so, wie sie bei der Gemeinde angezeigt sind. Bei
  «Einwohner», «Einwohner je km²», «Arbeitsplätze je 100 Einwohner», «Fläche», «Rinder je
  Einwohner» und «Landwirtschaftsbetriebe je 1'000 Einwohner» reichen die Werte von sehr klein
  bis sehr gross. Ihre Regler machen darum bei kleinen Werten feine Schritte und bei grossen
  grobe.

*Quellen*: (unchanged)

**French**

*De quoi s'agit-il ?*

- Lors d'une votation populaire, les voix de toutes les communes comptent. Ce site pose une
  question hypothétique : quelle aurait été l'issue d'une votation si seule une partie des
  communes avait voté ? Par exemple seulement les villes, seulement les communes où vivent
  beaucoup de jeunes, ou seulement celles où un parti est fort.
- C'est vous qui décidez quelles communes comptent. Le site recalcule aussitôt le résultat,
  selon les mêmes règles que le jour du vote. Vous voyez ainsi où un objet a trouvé ses voix, et
  s'il aurait connu une autre issue sans certaines communes.

*Un exemple : la loi sur le CO2*

- Le 13 juin 2021, la Suisse a rejeté de justesse la loi sur le CO2, avec 48.41% de oui.
- Supposons que seule la moitié la plus jeune des communes ait voté : les 1'061 communes sur
  2'105 où 19.20% des habitants au plus ont 65 ans ou plus. La loi aurait alors été acceptée,
  avec 50.35% de oui.
- → Voir l'exemple
- En haut de la page figure le vrai résultat, au-dessous le nouveau : « Avec votre sélection ».
  Sur la carte, les autres communes sont en gris foncé : elles ne comptent pas. Déplacez le
  point de droite du curseur « 65 ans et plus », et la carte et le résultat suivent aussitôt.

*Comment procéder*

1. Choisissez une votation sur la page d'accueil.
2. Sous « Choisir des communes », appuyez sur « Ajouter une caractéristique » et choisissez-en
   une, par exemple « 65 ans et plus ». Les caractéristiques décrivent les communes : combien de
   personnes y vivent, leur âge, les partis qu'elles élisent, et d'autres encore.
3. Sous la caractéristique apparaît un curseur à deux points. Les barres au-dessus montrent
   combien de communes se trouvent à chaque valeur. Déplacez les points : seules comptent les
   communes dont la valeur se situe entre les deux points.
4. Ajoutez d'autres caractéristiques si vous le souhaitez. Une commune ne compte alors que si
   elle se situe entre les points pour chaque caractéristique.
5. Cliquez ou touchez une commune sur la carte pour voir ses caractéristiques. Sa valeur est
   alors marquée sur chaque curseur.
6. « Retour au vrai résultat » annule la sélection.

- L'adresse de la page retient votre sélection : qui l'ouvre voit la même sélection. Sous
  « Comparer », vous appliquez une sélection à deux votations.

*Lire le résultat*

- En haut de la page d'une votation figure son résultat officiel. Ce n'est que lorsque vous
  choisissez des communes qu'un second résultat, recalculé, apparaît au-dessous : « Avec votre
  sélection ». Le vrai résultat reste affiché.
- Le nouveau résultat ne compte que les voix des communes de la sélection, selon les mêmes
  règles que le vrai : il faut la majorité du peuple et, là où l'objet le requiert, la majorité
  des cantons. Les communes hors de la sélection sont en gris foncé sur la carte.
- Un canton dans lequel il ne reste aucune commune n'a pas de voix. La majorité des cantons
  requiert alors moins de voix des cantons. S'il ne reste aucune commune, l'objet est rejeté.

*Ce que la sélection ne montre pas*

- L'exemple ne dit pas que les jeunes ont voté oui. La sélection garde ou écarte des communes
  entières avec toutes leurs voix. Dans les communes plus jeunes aussi, des personnes de plus de
  65 ans votent, et leurs voix comptent.
- La sélection montre donc comment certaines communes ont voté, et non certaines personnes. Et
  ce n'est pas une prévision : elle ne dit rien de l'issue d'une autre votation.

*Suissesses et Suisses de l'étranger*

- 11 ou 12 cantons comptent séparément les voix de leurs Suissesses et Suisses de l'étranger,
  soit 1.0% à 1.6% des voix valables. Ces personnes n'habitent dans aucune commune : elles ne
  figurent donc pas sur la carte et n'ont pas de caractéristiques.
- (unchanged)

*Les caractéristiques*, third paragraph:

- Une limite compare les valeurs telles qu'elles figurent pour la commune. Pour « Habitants »,
  « Habitants par km² », « Emplois pour 100 habitants », « Surface », « Bovins par habitant » et
  « Exploitations agricoles pour 1'000 habitants », les valeurs vont du très petit au très grand.
  Leurs curseurs avancent donc à petits pas pour les petites valeurs et à grands pas pour les
  grandes.

**Italian**

*Di che cosa si tratta*

- In una votazione popolare contano i voti di tutti i Comuni. Questo sito pone una domanda
  ipotetica: come sarebbe andata una votazione se avesse votato solo una parte dei Comuni? Per
  esempio solo le città, solo i Comuni con molti giovani o solo quelli in cui un partito è
  forte.
- È Lei a decidere quali Comuni contano. Il sito ricalcola subito il risultato, con le stesse
  regole del giorno della votazione. Così vede dove un oggetto ha raccolto i suoi voti e se,
  senza certi Comuni, l'esito sarebbe stato diverso.

*Un esempio: la legge sul CO2*

- Il 13 giugno 2021 la Svizzera ha respinto di misura la legge sul CO2, con il 48.41% di sì.
- Supponiamo che abbia votato solo la metà più giovane dei Comuni: i 1'061 Comuni su 2'105 in
  cui al massimo il 19.20% degli abitanti ha 65 anni o più. La legge sarebbe stata accettata,
  con il 50.35% di sì.
- → Vedere l'esempio
- In alto nella pagina c'è il risultato reale, sotto quello nuovo: «Con la Sua selezione».
  Sulla carta gli altri Comuni sono grigio scuro: non contano. Sposti il punto destro del
  cursore «65 anni e più», e la carta e il risultato seguono subito.

*Come procedere*

1. Scelga una votazione nella pagina iniziale.
2. Sotto «Scegliere i Comuni» prema «Aggiungere una caratteristica» e ne scelga una, per
   esempio «65 anni e più». Le caratteristiche descrivono i Comuni: quante persone vi abitano,
   quanti anni hanno, quali partiti votano e altro ancora.
3. Sotto la caratteristica compare un cursore con due punti. Le barre sopra mostrano quanti
   Comuni si trovano a ogni valore. Sposti i punti: contano solo i Comuni con un valore tra i
   due punti.
4. Se vuole, aggiunga altre caratteristiche. Un Comune conta allora solo se si trova tra i punti
   per ogni caratteristica.
5. Clicchi o tocchi un Comune sulla carta per vederne le caratteristiche. Il suo valore è allora
   segnato su ogni cursore.
6. Con «Tornare al risultato reale» annulla la selezione.

- L'indirizzo della pagina conserva la Sua selezione: chi lo apre vede la stessa selezione.
  Sotto «Confrontare» applica una selezione a due votazioni.

*Leggere il risultato*

- In cima alla pagina di una votazione figura il suo risultato ufficiale. Solo quando sceglie
  dei Comuni compare sotto un secondo risultato, ricalcolato: «Con la Sua selezione». Il
  risultato reale rimane.
- Il nuovo risultato conta solo i voti dei Comuni della selezione, con le stesse regole di
  quello reale: ci vuole la maggioranza del popolo e, dove l'oggetto lo richiede, la
  maggioranza dei Cantoni. I Comuni fuori dalla selezione sono grigio scuro sulla carta.
- Un Cantone in cui non rimane nessun Comune non ha alcun voto. Per la maggioranza dei Cantoni
  servono allora meno voti dei Cantoni. Se non rimane nessun Comune, l'oggetto è respinto.

*Che cosa la selezione non mostra*

- L'esempio non dice che i giovani hanno votato sì. La selezione mantiene o esclude interi
  Comuni con tutti i loro voti. Anche nei Comuni più giovani votano persone con più di 65 anni,
  e i loro voti contano.
- La selezione mostra quindi come hanno votato certi Comuni, non certe persone. E non è una
  previsione: non dice nulla sull'esito di un'altra votazione.

*Svizzere e Svizzeri all'estero*

- 11 o 12 Cantoni contano separatamente i voti delle loro Svizzere e dei loro Svizzeri
  all'estero, cioè dall'1.0% all'1.6% dei voti validi. Queste persone non abitano in nessun
  Comune: per questo non figurano sulla carta e non hanno caratteristiche.
- (unchanged)

*Le caratteristiche*, third paragraph:

- Un limite confronta i valori come figurano per il Comune. Per «Abitanti», «Abitanti per km²»,
  «Impieghi ogni 100 abitanti», «Superficie», «Bovini per abitante» e «Aziende agricole
  ogni 1'000 abitanti» i valori vanno da molto piccoli a molto grandi. I loro cursori avanzano
  quindi a piccoli passi per i valori piccoli e a grandi passi per quelli grandi.

The names of controls and characteristics quoted above are those of `de.ts`, `fr.ts` and
`it.ts` on 2026-11-30. The apply step takes them from the texts' constants (decision 6).

## Risks / Trade-offs

- **The guide gets longer**: nine sections instead of seven. The three new ones are short, and
  the reference sections lose the rules that moved up. The width tests (one column of 42rem, no
  paragraph over 40rem, every page within 360 pixels) cover the new parts.
- **"Die jüngere Hälfte"**: 1'061 of 2'105 is 50.4%, so "Hälfte" is approximate. The sentence
  gives the exact count right after it.
- **The yearly list of municipalities** (2027-01-01) will likely change 2'105, and perhaps the
  other figures. The unit test then fails (decision 4), and the fix is to update the three texts
  and `investigations/limits.md`, 9. `pipeline/README.md` gets a line on this.
- **`!important` in one rule** (decision 10): it lives in a `<noscript>` and applies only
  without scripts.
- **A guide does not fix a page that confuses.** Test persons got lost on the vote's page. A
  better guide helps only those who open it. See Open Questions.

## Performance

The guide is static text built at build time. Nothing on it is calculated when a visitor acts,
so no budget applies. The example's link opens a vote's page, whose budgets stand.

## Open Questions

- Should the start page or a vote's page point to the example ("Ein Beispiel ansehen") or
  explain its controls itself? That is deferred to a separate change, once Q has seen whether
  the new guide helps the test persons.
