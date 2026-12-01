// The German texts of the screen (texts/index.ts).
import type { Texts } from './index.ts';

const REMOVE_LIMIT = 'Entfernen';
const WITH_SELECTION = 'Mit Ihrer Auswahl';
const MAJORITY_OF_VOTERS = 'Volksmehr';
const MAJORITY_OF_CANTONS = 'Ständemehr';
// The controls the guide's steps name (design of rewrite-reading-guide, decision 6).
const AGE_65 = '65 Jahre und älter';
const LIMITS_HEADING = 'Gemeinden auswählen';
const ADD_LIMIT = 'Merkmal hinzufügen';
const BACK_TO_REAL = 'Zurück zum echten Ergebnis';
const COMPARE_ENTRY = 'Vergleichen';

export const de: Texts = {
  LANGUAGE: 'de',
  TITLE: 'Popular Vote Explorer',
  ALL_VOTES: 'Alle Abstimmungen',
  MONTHS: [
    'Januar',
    'Februar',
    'März',
    'April',
    'Mai',
    'Juni',
    'Juli',
    'August',
    'September',
    'Oktober',
    'November',
    'Dezember',
  ],
  // The day and the month joined by a non-breaking space, so that a line never parts them.
  date: (day, month, year) => `${String(day)}.\u00a0${month} ${String(year)}`,
  day: (day, month) => `${String(day)}.\u00a0${month}`,
  KINDS: {
    'mandatory-referendum': 'Obligatorisches Referendum',
    'optional-referendum': 'Fakultatives Referendum',
    'popular-initiative': 'Volksinitiative',
    'initiative-with-counter-proposal': 'Volksinitiative mit Gegenentwurf',
    'counter-proposal': 'Gegenentwurf',
    'tie-break-question': 'Stichfrage',
  },
  MAJORITIES_NEEDED: {
    'voters-and-cantons': 'Braucht das Volksmehr und das Ständemehr.',
    voters: 'Braucht nur das Volksmehr.',
  },

  // The list.
  START_HEADING:
    'Wie hätte die Schweiz abgestimmt, wenn nur ein Teil der Gemeinden an die Urne gegangen wäre?',
  startLead: (furtherCharacteristics) =>
    'Wählen Sie eine Abstimmung und grenzen Sie die Gemeinden ein: nach Einwohnerzahl, Alter, ' +
    `Parteistärke und ${String(furtherCharacteristics)} weiteren Merkmalen. Karte und Ergebnis ` +
    'werden sofort neu berechnet.',
  START_NOTE: 'Ein Gedankenexperiment.',
  SEARCH_TITLES: 'Titel suchen',
  NO_MATCH: 'Keine Abstimmung passt zu dieser Suche.',
  KEPT: 'Ergebnis',
  KEEP_ALL: 'Alle',
  KEEP_ACCEPTED: 'Angenommen',
  KEEP_REJECTED: 'Abgelehnt',
  KEEP_CLOSE: 'Knappes Ergebnis',
  YEARS: 'Jahre',
  LIST_PASSED: 'angenommen',
  LIST_FAILED: 'abgelehnt',
  listShare: (yesShare) => `${yesShare} Ja`,
  listTieBreak: (initiativeShare) => `${initiativeShare} für die Initiative`,
  MARK_NOTE: 'Hinweis',

  // A vote's page: the figures.
  YES: 'Ja',
  NO: 'Nein',
  YES_VOTES: 'Ja-Stimmen',
  NO_VOTES: 'Nein-Stimmen',
  YES_SHARE: 'Ja-Anteil',
  TURNOUT: 'Stimmbeteiligung',

  // A vote's page: the verdicts.
  MAJORITY_OF_VOTERS,
  MAJORITY_OF_CANTONS,
  REACHED: 'Ja',
  NOT_REACHED: 'Nein',
  NOT_NEEDED: 'nicht nötig',
  NOTHING_LEFT: 'keine Gemeinde übrig',
  PASSED: 'Angenommen',
  FAILED: 'Abgelehnt',
  cantonalVotes: (inFavour, against) => `${inFavour} : ${against}`,

  // A vote's page: the table of the cantons.
  CANTONS_HEADING: 'Kantone',
  CANTON_BARS: 'Jeder Balken reicht von 50% bis zum Ja-Anteil des Kantons.',
  CANTON_BARS_SELECTION:
    'Jeder Balken reicht von 50% bis zum Ja-Anteil des Kantons; der Strich zeigt sein echtes ' +
    'Ergebnis.',
  CANTON: 'Kanton',
  CANTONAL_VOTES: 'Standesstimmen',
  SIDE: 'Seite',

  // A vote's page: the tie-break question.
  forTheInitiative: (count, share) => `Für die Initiative: ${count} (${share})`,
  forTheCounterProposal: (count, share) => `Für den Gegenentwurf: ${count} (${share})`,
  tieBreakCantons: (initiative, counterProposal) =>
    `Stände: ${initiative} für die Initiative, ${counterProposal} für den Gegenentwurf`,
  TIE_BREAK_NOT_JUDGED:
    'Die Stichfrage zählt nur, wenn die Initiative und der Gegenentwurf beide angenommen sind; ' +
    'sie wird hier nicht beurteilt.',

  // A vote's page: what the sources say.
  SOURCE: 'Quelle: ',
  explanationsLink: (documentLanguage) =>
    documentLanguage === null
      ? 'Erläuterungen des Bundesrates (PDF)'
      : `Erläuterungen des Bundesrates (PDF, ${{ de: 'auf Deutsch', fr: 'auf Französisch', it: 'auf Italienisch' }[documentLanguage]})`,
  NOTE_HEADING: 'Hinweis der Bundeskanzlei',
  knownDifference: (official, count, reference, difference, more) =>
    `Das erwahrte Ergebnis zählt ${official} ${count === 'yes' ? 'Ja' : 'Nein'}-Stimmen ` +
    `(${reference}); die Zahlen der Gemeinden, aus denen hier gerechnet wird, ergeben ` +
    `${difference} ${more ? 'mehr' : 'weniger'}.`,

  // A vote's page: the map (spec result-map).
  legendClass: (yes, from) =>
    `${yes ? 'Ja' : 'Nein'}: ${from === 80 ? '80% und mehr' : `${String(from)}–${String(from + 10)}%`}`,
  LEGEND_SCALE: 'Ja-Anteil in %',
  LEGEND_TIE: 'Gleich viele Ja wie Nein',
  LEGEND_WITHOUT_RESULT: 'Kein eigenes Ergebnis',
  WITHOUT_RESULT:
    'Kein eigenes Ergebnis: Ihre Stimmen sind mit denen einer anderen Gemeinde gezählt.',
  MAP_HEADING: 'Karte der Gemeinden',
  mapSource: (date, lakesSet) =>
    `Kartengrundlage: © BFS, Gemeinden und Kantone am ${date}, Seen: ThemaKart ${String(lakesSet)}`,
  swissAbroadNotOnTheMap: (cantons) =>
    'Nicht auf der Karte: die Stimmen der Auslandschweizerinnen und Auslandschweizer, ' +
    `die ${String(cantons)} Kantone getrennt zählen.`,
  ZOOM_IN: 'Vergrössern',
  ZOOM_OUT: 'Verkleinern',
  WHOLE_SWITZERLAND: 'Ganze Schweiz',
  MAP_FAILED: 'Die Karte kann nicht geladen werden.',
  mapLabel: (title) =>
    `Karte der Gemeinden: ${title}. Die Zahlen der Kantone stehen in der Tabelle unter der Karte.`,

  // A vote's page: the characteristics of a municipality (specs characteristics and result-map).
  CHARACTERISTIC: {
    inhabitants: 'Einwohner',
    foreigners: 'Ausländeranteil',
    'born-abroad': 'Im Ausland geboren',
    'age-0-17': '0–17 Jahre',
    'age-18-34': '18–34 Jahre',
    'age-35-49': '35–49 Jahre',
    'age-50-64': '50–64 Jahre',
    'age-65': AGE_65,
    density: 'Einwohner je km²',
    fdp: 'FDP',
    centre: 'Die Mitte (bis 2020 CVP und BDP)',
    sp: 'SP',
    svp: 'SVP',
    glp: 'GLP',
    greens: 'Grüne',
    'other-parties': 'Übrige Parteien',
    german: 'Deutsch',
    french: 'Französisch',
    italian: 'Italienisch',
    romansh: 'Rätoromanisch',
    reformed: 'Evangelisch-reformiert',
    catholic: 'Römisch-katholisch',
    'no-religion': 'Keine Religionszugehörigkeit',
    'higher-education': 'Hochschule oder höhere Berufsbildung',
    'compulsory-education': 'Obligatorische Schule oder keine Ausbildung',
    'owner-occupied': 'Vom Eigentümer bewohnte Wohnungen',
    'single-family-houses': 'Einfamilienhäuser',
    jobs: 'Arbeitsplätze je 100 Einwohner',
    'primary-sector': 'Arbeitsplätze im Primärsektor',
    'secondary-sector': 'Arbeitsplätze im Sekundärsektor',
    'tertiary-sector': 'Arbeitsplätze im Tertiärsektor',
    area: 'Fläche',
    cattle: 'Rinder je Einwohner',
    farms: "Landwirtschaftsbetriebe je 1'000 Einwohner",
    'organic-farmland': 'Bio-Anteil der landwirtschaftlichen Nutzfläche',
  },
  PANEL_HEADING: 'Merkmale der Gemeinde',
  PANEL_PROMPT: 'Klicken Sie auf eine Gemeinde, um ihre Merkmale zu sehen.',
  PANEL_LOADING: 'Die Merkmale werden geladen …',
  PANEL_FAILED: 'Die Merkmale können nicht geladen werden.',
  NO_FIGURE: 'keine Angabe',
  populationHeading: (year) => `Bevölkerung Ende ${String(year)}`,
  electionHeading: (year) => `Nationalratswahl ${String(year)}`,
  languagesHeading: (year) => `Hauptsprache, Volkszählung ${String(year)}`,
  religionHeading: (year) => `Religion, Volkszählung ${String(year)}`,
  educationHeading: (year) => `Ausbildung, Volkszählung ${String(year)}`,
  housingHeading: (year) => `Wohnen, Volkszählung ${String(year)}`,
  jobsHeading: (year) => `Arbeit Ende ${String(year)}`,
  GROUP: {
    population: 'Bevölkerung',
    election: 'Nationalratswahl',
    languages: 'Hauptsprache',
    religion: 'Religion',
    education: 'Ausbildung',
    housing: 'Wohnen',
    jobs: 'Arbeit',
    land: 'Fläche und Landwirtschaft',
  },
  ofDate: (name, date) => `${name} (${date})`,
  characteristic: (name, value) => `${name}: ${value}`,
  CHARACTERISTICS_SOURCES:
    'Quellen: BFS (STATPOP, STATENT, Nationalratswahlen, Volkszählung 2000, ' +
    'Landwirtschaftliche Strukturerhebung); swisstopo (swissBOUNDARIES3D 2026).',

  // The comparison of two votes (spec vote-comparison).
  COMPARE_HEADING: 'Zwei Abstimmungen vergleichen',
  COMPARE_ENTRY,
  FIRST_VOTE: 'Erste Abstimmung',
  SECOND_VOTE: 'Zweite Abstimmung',
  REAL_RESULT: 'Echtes Ergebnis',
  VOTE_LOADING: 'Die Ergebnisse werden geladen.',
  VOTE_FAILED: 'Die Ergebnisse dieser Abstimmung lassen sich nicht laden.',
  SAME_MUNICIPALITIES:
    'Die Gemeinden werden nach den Zahlen der ersten Abstimmung ausgewählt; in beiden ' +
    'Abstimmungen zählen dieselben Gemeinden.',
  COMPARE_LINK: 'Mit einer anderen Abstimmung vergleichen',
  COMPARE_PROMPT:
    'Wählen Sie zwei Abstimmungen. Die Gemeinden, die Sie danach auswählen, zählen in beiden.',

  // The limits (spec limits).
  populationDate: (year) => `Ende ${String(year)}`,
  censusDate: (year) => `Volkszählung ${String(year)}`,
  limitLabel: (name, date, lower, upper) => `${name} (${date}): von ${lower} bis ${upper}`,
  LIMITS_HEADING,
  THOUGHT_EXPERIMENT:
    'Ein Gedankenexperiment: So wäre die Abstimmung ausgegangen, wenn nur die ausgewählten ' +
    'Gemeinden abgestimmt hätten.',
  ADD_LIMIT,
  CHOOSE: '–',
  REMOVE_LIMIT,
  lowerBound: (name) => `Untere Grenze: ${name}`,
  upperBound: (name) => `Obere Grenze: ${name}`,
  ABROAD_SWITCH:
    'Auslandschweizerinnen und Auslandschweizer mitzählen (in jedem Kanton, in dem eine Gemeinde ' +
    'übrig ist)',
  LIMITS_FAILED: 'Ohne die Merkmale lassen sich keine Gemeinden auswählen.',
  unusableParts: (parts) =>
    `Diese Angaben der Adresse liessen sich nicht anwenden: ${parts.map((part) => `«${part}»`).join(', ')}.`,
  removeLimit: (name) => `${REMOVE_LIMIT}: ${name}`,
  WITH_SELECTION,
  SELECTION_PLACE:
    'Sobald Sie bei einem Merkmal eine Grenze setzen, steht hier das Ergebnis der Gemeinden, ' +
    'die übrig bleiben.',
  LEGEND_SET_ASIDE: 'Nicht in der Auswahl',
  SET_ASIDE: 'Nicht in der Auswahl.',
  remainingCount: (remaining, all) =>
    `In der Auswahl: ${remaining} von ${all} Gemeinden mit eigenem Ergebnis.`,
  NOTHING_REMAINS: 'Keine Gemeinde mit eigenem Ergebnis ist übrig.',
  BACK_TO_REAL,
  NEEDS_SCRIPT:
    'Ohne JavaScript zeigt diese Seite nur das echte Ergebnis. Um Gemeinden auszuwählen, schalten Sie JavaScript ein.',
  CLOSE_LIST: 'Schliessen',

  // The reading guide (spec reading-guide).
  GUIDE_HEADING: 'Lesehilfe',
  GUIDE_LINK: 'Lesehilfe und Quellen',
  GUIDE_SECTIONS: [
    {
      heading: 'Worum es geht',
      paragraphs: [
        'Bei einer Volksabstimmung zählen die Stimmen aus allen Gemeinden. Diese Website ' +
          'stellt eine Was-wäre-wenn-Frage: Wie wäre eine Abstimmung ausgegangen, wenn nur ein ' +
          'Teil der Gemeinden abgestimmt hätte? Zum Beispiel nur die Städte, nur die Gemeinden ' +
          'mit vielen Jungen oder nur jene, in denen eine bestimmte Partei stark ist.',
        'Sie legen fest, welche Gemeinden zählen. Die Seite rechnet das Ergebnis sofort neu, ' +
          'nach denselben Regeln wie am Abstimmungstag. So sehen Sie, wo eine Vorlage ihre ' +
          'Stimmen geholt hat und ob sie ohne bestimmte Gemeinden anders ausgegangen wäre.',
      ],
    },
    {
      heading: 'Ein Beispiel: das CO2-Gesetz',
      paragraphs: [
        'Am 13.\u00a0Juni 2021 lehnte die Schweiz das CO2-Gesetz knapp ab, mit 48.41% Ja.',
        "Nehmen wir an, nur die jüngere Hälfte der Gemeinden hätte abgestimmt: die 1'061 von " +
          "2'105 Gemeinden, in denen höchstens 19.20% der Einwohner 65 Jahre oder älter sind. " +
          'Dann wäre das Gesetz angenommen worden, mit 50.35% Ja.',
      ],
      link: 'Das Beispiel ansehen',
      after: [
        `Auf der Seite steht oben das echte Ergebnis, darunter das neue: «${WITH_SELECTION}». ` +
          'Auf der Karte sind die anderen Gemeinden dunkelgrau, sie zählen nicht mit. Ziehen ' +
          `Sie den rechten Punkt des Reglers bei «${AGE_65}», und Karte und Ergebnis folgen ` +
          'sofort.',
      ],
    },
    {
      heading: 'So gehen Sie vor',
      paragraphs: [],
      steps: [
        'Wählen Sie auf der Startseite eine Abstimmung.',
        `Drücken Sie bei «${LIMITS_HEADING}» auf «${ADD_LIMIT}» und wählen Sie ein Merkmal, ` +
          `zum Beispiel «${AGE_65}». Merkmale beschreiben die Gemeinden: wie viele Menschen ` +
          'dort wohnen, wie alt sie sind, welche Parteien sie wählen und mehr.',
        'Unter dem Merkmal erscheint ein Regler mit zwei Punkten. Die Balken darüber zeigen, ' +
          'wie viele Gemeinden bei welchem Wert liegen. Ziehen Sie die Punkte: Es zählen nur ' +
          'die Gemeinden, deren Wert zwischen den beiden Punkten liegt.',
        'Fügen Sie weitere Merkmale hinzu, wenn Sie wollen. Eine Gemeinde zählt dann nur, wenn ' +
          'sie bei jedem Merkmal zwischen den Punkten liegt.',
        'Klicken oder tippen Sie auf eine Gemeinde der Karte, um ihre Merkmale zu sehen. Ihr ' +
          'Wert ist dann auf jedem Regler markiert.',
        `Mit «${BACK_TO_REAL}» heben Sie die Auswahl wieder auf.`,
      ],
      after: [
        'Die Adresse der Seite hält Ihre Auswahl fest: Wer sie öffnet, sieht dieselbe Auswahl. ' +
          `Unter «${COMPARE_ENTRY}» wenden Sie eine Auswahl auf zwei Abstimmungen an.`,
      ],
    },
    {
      heading: 'So lesen Sie das Ergebnis',
      paragraphs: [
        'Oben auf der Seite einer Abstimmung steht ihr amtliches Ergebnis. Erst wenn Sie ' +
          'Gemeinden auswählen, steht darunter ein zweites, neu berechnetes Ergebnis: ' +
          `«${WITH_SELECTION}». Das echte bleibt stehen.`,
        'Das neue Ergebnis zählt nur die Stimmen der Gemeinden in der Auswahl, nach denselben ' +
          'Regeln wie das echte: Es braucht das Volksmehr und, wo die Vorlage es verlangt, das ' +
          'Ständemehr. Die Gemeinden ausserhalb der Auswahl sind auf der Karte dunkelgrau.',
        'Ein Kanton, in dem keine Gemeinde übrig ist, hat keine Standesstimme. Für das ' +
          'Ständemehr braucht es dann weniger Standesstimmen. Bleibt gar keine Gemeinde übrig, ' +
          'ist die Vorlage abgelehnt.',
      ],
    },
    {
      heading: 'Was die Auswahl nicht zeigt',
      paragraphs: [
        'Das Beispiel heisst nicht, dass die Jungen Ja gestimmt haben. Die Auswahl behält oder ' +
          'streicht ganze Gemeinden mit allen ihren Stimmen. Auch in den jüngeren Gemeinden ' +
          'stimmen über 65-Jährige, und ihre Stimmen zählen mit.',
        'Die Auswahl zeigt also, wie bestimmte Gemeinden gestimmt haben, nicht bestimmte ' +
          'Menschen. Und sie ist keine Prognose: Wie eine andere Abstimmung ausgeht, sagt sie ' +
          'nicht.',
      ],
    },
    {
      heading: 'Auslandschweizerinnen und Auslandschweizer',
      paragraphs: [
        '11 oder 12 Kantone zählen die Stimmen ihrer Auslandschweizerinnen und ' +
          'Auslandschweizer getrennt; das sind 1.0% bis 1.6% der gültigen Stimmen. Diese ' +
          'Stimmberechtigten wohnen in keiner Gemeinde. Darum stehen sie nicht auf der Karte, ' +
          'und es gibt zu ihnen keine Merkmale.',
        'Der Schalter «Auslandschweizerinnen und Auslandschweizer mitzählen» bestimmt, ob ihre ' +
          'Stimmen in die Auswahl eingehen. Sie zählen nur in einem Kanton, in dem noch eine ' +
          'Gemeinde übrig ist.',
      ],
    },
    {
      heading: 'Gemeinden ohne eigenes Ergebnis oder ohne Angabe',
      paragraphs: [
        'Wenige Gemeinden haben kein eigenes Ergebnis: Ihre Stimmen sind mit denen einer ' +
          'anderen Gemeinde gezählt. Sie sind auf der Karte schraffiert. Ob eine Auswahl sie ' +
          'behält oder streicht, ändert am Ergebnis nichts.',
        'Bei einigen kleinen Gemeinden des Kantons Bern fehlen die Parteistärken. Bei den ' +
          'Arbeitsplätzen eines Sektors fehlt die Angabe, wo das BFS die Zahl nicht ' +
          'veröffentlicht, und beim Bio-Anteil, wo es keine landwirtschaftliche Nutzfläche ' +
          'gibt. Eine Gemeinde ohne Angabe fällt weg, sobald die Grenze dieses Merkmals enger ' +
          'gestellt ist.',
      ],
    },
    {
      heading: 'Die Merkmale',
      paragraphs: [
        'Für eine Abstimmung gelten Bevölkerung, Arbeitsplätze, Rinder und ' +
          'Landwirtschaftsbetriebe aus dem letzten Jahr vor dem Abstimmungstag und die ' +
          'Parteistärken aus der letzten Nationalratswahl davor. Hauptsprache, Religion, ' +
          'Ausbildung und Wohnen stammen aus der Volkszählung 2000, die Fläche ist die von ' +
          '2026. Sind die Zahlen des letzten Jahres noch nicht veröffentlicht, gelten die ' +
          'neuesten davor.',
        'Arbeitsplätze sind die Beschäftigten der Betriebe in der Gemeinde, wo immer diese ' +
          'wohnen. Zu Hauptsprache, Religion, Ausbildung und Wohnen gibt es keine neueren ' +
          'Zahlen für jede Gemeinde.',
        'Eine Grenze vergleicht die Werte so, wie sie bei der Gemeinde angezeigt sind. Bei ' +
          '«Einwohner», «Einwohner je km²», «Arbeitsplätze je 100 Einwohner», «Fläche», ' +
          "«Rinder je Einwohner» und «Landwirtschaftsbetriebe je 1'000 Einwohner» reichen die " +
          'Werte von sehr klein bis sehr gross. Ihre Regler machen darum bei kleinen Werten ' +
          'feine Schritte und bei grossen grobe.',
      ],
    },
  ],
  SOURCES_HEADING: 'Quellen',
  SOURCE_VOTES:
    'Abstimmungsergebnisse: Bundesamt für Statistik (BFS), eidgenössische Volksabstimmungen, ' +
    'Ergebnisse nach Gemeinden; Bundeskanzlei, erwahrte Ergebnisse im Bundesblatt.',
  sourceMap: (date, lakesSet) =>
    'Gemeinden und Karte: BFS, Amtliches Gemeindeverzeichnis der Schweiz und generalisierte ' +
    `Gemeindegrenzen, Stand ${date}; BFS, ThemaKart ${String(lakesSet)} (Seen).`,
  SOURCE_CHARACTERISTICS:
    'Merkmale: BFS, STATPOP; BFS, STATENT; BFS, Nationalratswahlen; BFS, Volkszählung 2000; ' +
    'BFS, Landwirtschaftliche Strukturerhebung; swisstopo, swissBOUNDARIES3D 2026.',
  SOURCE_SUMMARIES:
    'Kurzbeschreibungen der Vorlagen: von dieser Website selbst geschrieben, nach den ' +
    '«Erläuterungen des Bundesrates», und kein amtlicher Text. Ein Link unter jeder ' +
    'Beschreibung führt zu den Erläuterungen, für die Abstimmungen bis März 2015 zu den ' +
    'Kopien von Swissvotes (Universität Bern).',
  SOURCES_FILE: 'Alle gelesenen Dateien und ihre Abfragen:',
};
