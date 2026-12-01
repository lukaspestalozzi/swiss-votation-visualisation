## ADDED Requirements

### Requirement: Without scripts

In a browser that runs no scripts, a vote's page SHALL show its real result, its summary and the
table of the cantons. In place of the limits' controls it SHALL say that the page shows only the
real result without JavaScript, and how to choose municipalities. It SHALL show neither the
message that the characteristics are loading, nor the place of the selection's result, nor the
panel of characteristics, which no script will ever fill. With scripts, that sentence SHALL NOT
be shown.

#### Scenario: The notice in three languages

- **GIVEN** a browser that runs no scripts
- **WHEN** a visitor opens `/de/votes/6440/`, `/fr/votes/6440/` and `/it/votes/6440/`
- **THEN** the section "Gemeinden auswählen" says "Ohne JavaScript zeigt diese Seite nur das echte
  Ergebnis. Um Gemeinden auszuwählen, schalten Sie JavaScript ein.", in French "Sans JavaScript,
  cette page n'affiche que le vrai résultat. Pour choisir des communes, activez JavaScript.", in
  Italian "Senza JavaScript questa pagina mostra solo il risultato reale. Per scegliere i Comuni,
  attivi JavaScript."
- **AND** the page shows the real result

#### Scenario: Nothing that waits for a script

- **GIVEN** a browser that runs no scripts
- **WHEN** a visitor opens `/de/votes/6440/`
- **THEN** the page shows no "Die Merkmale werden geladen …", no place of the selection's result
  and no heading "Merkmale der Gemeinde"

#### Scenario: With scripts

- **WHEN** a visitor opens `/de/votes/6440/`
- **THEN** the place of the selection's result is shown, and the sentence on JavaScript is not
