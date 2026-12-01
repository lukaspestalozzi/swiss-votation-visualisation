// The French texts of the screen (texts/index.ts), with the Confederation's terms
// (investigations/languages.md; design of add-interface-languages, decision 11): "vous", no space
// before a colon, « » without inner spaces.
import type { Texts } from './index.ts';

const REMOVE_LIMIT = 'Retirer';
const WITH_SELECTION = 'Avec votre sélection';
const MAJORITY_OF_VOTERS = 'Majorité du peuple';
const MAJORITY_OF_CANTONS = 'Majorité des cantons';
// The controls the guide's steps name (design of rewrite-reading-guide, decision 6).
const AGE_65 = '65 ans et plus';
const LIMITS_HEADING = 'Choisir des communes';
const ADD_LIMIT = 'Ajouter une caractéristique';
const BACK_TO_REAL = 'Retour au vrai résultat';
const COMPARE_ENTRY = 'Comparer';

export const fr: Texts = {
  LANGUAGE: 'fr',
  TITLE: 'Popular Vote Explorer',
  ALL_VOTES: 'Toutes les votations',
  MONTHS: [
    'janvier',
    'février',
    'mars',
    'avril',
    'mai',
    'juin',
    'juillet',
    'août',
    'septembre',
    'octobre',
    'novembre',
    'décembre',
  ],
  // The first day of a month as the Constitution's footnotes write it: "1er".
  // The day and the month joined by a non-breaking space, so that a line never parts them.
  date: (day, month, year) => `${day === 1 ? '1er' : String(day)}\u00a0${month} ${String(year)}`,
  day: (day, month) => `${day === 1 ? '1er' : String(day)}\u00a0${month}`,
  KINDS: {
    'mandatory-referendum': 'Référendum obligatoire',
    'optional-referendum': 'Référendum facultatif',
    'popular-initiative': 'Initiative populaire',
    'initiative-with-counter-proposal': 'Initiative populaire avec contre-projet',
    'counter-proposal': 'Contre-projet',
    'tie-break-question': 'Question subsidiaire',
  },
  MAJORITIES_NEEDED: {
    'voters-and-cantons': 'Requiert la majorité du peuple et la majorité des cantons.',
    voters: 'Requiert seulement la majorité du peuple.',
  },

  // The list.
  // A word joiner after the hyphen, so that a line never parts "aurait-elle".
  START_HEADING:
    'Comment la Suisse aurait-\u2060elle voté si seule une partie des communes ' +
    "s'était rendue aux urnes\u202f?",
  startLead: (furtherCharacteristics) =>
    "Choisissez une votation et délimitez les communes\u00a0: selon le nombre d'habitants, l'âge, la " +
    `force des partis et ${String(furtherCharacteristics)} autres caractéristiques. La carte et ` +
    'le résultat sont recalculés aussitôt.',
  START_NOTE: 'Une expérience de pensée.',
  SEARCH_TITLES: 'Rechercher un titre',
  NO_MATCH: 'Aucune votation ne correspond à cette recherche.',
  KEPT: 'Résultat',
  // The objects put to the vote, as the rows say "accepté" and "rejeté".
  KEEP_ALL: 'Tous',
  KEEP_ACCEPTED: 'Acceptés',
  KEEP_REJECTED: 'Rejetés',
  KEEP_CLOSE: 'Résultat serré',
  YEARS: 'Années',
  LIST_PASSED: 'accepté',
  LIST_FAILED: 'rejeté',
  listShare: (yesShare) => `${yesShare} de oui`,
  listTieBreak: (initiativeShare) => `${initiativeShare} pour l'initiative`,
  MARK_NOTE: 'Note',

  // A vote's page: the figures.
  YES: 'Oui',
  NO: 'Non',
  YES_VOTES: 'Oui',
  NO_VOTES: 'Non',
  YES_SHARE: 'Pourcentage de oui',
  TURNOUT: 'Participation',

  // A vote's page: the verdicts.
  MAJORITY_OF_VOTERS,
  MAJORITY_OF_CANTONS,
  REACHED: 'Oui',
  NOT_REACHED: 'Non',
  NOT_NEEDED: 'pas nécessaire',
  NOTHING_LEFT: 'aucune commune restante',
  PASSED: 'Accepté',
  FAILED: 'Rejeté',
  cantonalVotes: (inFavour, against) => `${inFavour} : ${against}`,

  // A vote's page: the table of the cantons.
  CANTONS_HEADING: 'Cantons',
  CANTON_BARS: 'Chaque barre va de 50% au pourcentage de oui du canton.',
  CANTON_BARS_SELECTION:
    'Chaque barre va de 50% au pourcentage de oui du canton\u202f; le trait indique son vrai résultat.',
  CANTON: 'Canton',
  CANTONAL_VOTES: 'Voix des cantons',
  SIDE: 'Résultat',

  // A vote's page: the tie-break question.
  forTheInitiative: (count, share) => `Pour l'initiative\u00a0: ${count} (${share})`,
  forTheCounterProposal: (count, share) => `Pour le contre-projet\u00a0: ${count} (${share})`,
  tieBreakCantons: (initiative, counterProposal) =>
    `Cantons\u00a0: ${initiative} pour l'initiative, ${counterProposal} pour le contre-projet`,
  TIE_BREAK_NOT_JUDGED:
    "La question subsidiaire ne compte que si l'initiative et le contre-projet sont tous deux " +
    "acceptés\u202f; elle n'est pas évaluée ici.",

  // A vote's page: what the sources say.
  SOURCE: 'Source\u00a0: ',
  explanationsLink: (documentLanguage) =>
    documentLanguage === null
      ? 'Explications du Conseil fédéral (PDF)'
      : `Explications du Conseil fédéral (PDF, ${{ de: 'en allemand', fr: 'en français', it: 'en italien' }[documentLanguage]})`,
  NOTE_HEADING: 'Note de la Chancellerie fédérale',
  knownDifference: (official, count, reference, difference, more) =>
    `Le résultat validé compte ${official} ${count === 'yes' ? 'oui' : 'non'} (${reference})\u202f; ` +
    'les chiffres des communes sur lesquels se fonde le calcul donnent ' +
    `${difference} de ${more ? 'plus' : 'moins'}.`,

  // A vote's page: the map (spec result-map).
  legendClass: (yes, from) =>
    `${yes ? 'Oui' : 'Non'}\u00a0: ${from === 80 ? '80% et plus' : `${String(from)}–${String(from + 10)}%`}`,
  LEGEND_SCALE: 'Pourcentage de oui',
  LEGEND_TIE: 'Autant de oui que de non',
  LEGEND_WITHOUT_RESULT: 'Pas de résultat propre',
  WITHOUT_RESULT:
    "Pas de résultat propre\u00a0: ses voix sont comptées avec celles d'une autre commune.",
  MAP_HEADING: 'Carte des communes',
  mapSource: (date, lakesSet) =>
    `Fond de carte\u00a0: © OFS, communes et cantons au ${date}, lacs\u00a0: ThemaKart ${String(lakesSet)}`,
  swissAbroadNotOnTheMap: (cantons) =>
    "Pas sur la carte\u00a0: les voix des Suissesses et Suisses de l'étranger, " +
    `que ${String(cantons)} cantons comptent séparément.`,
  ZOOM_IN: 'Agrandir',
  ZOOM_OUT: 'Réduire',
  WHOLE_SWITZERLAND: 'Toute la Suisse',
  MAP_FAILED: 'La carte ne peut pas être chargée.',
  mapLabel: (title) =>
    `Carte des communes\u00a0: ${title}. Les chiffres des cantons figurent dans le tableau sous la carte.`,

  // A vote's page: the characteristics of a municipality (specs characteristics and result-map).
  CHARACTERISTIC: {
    inhabitants: 'Habitants',
    foreigners: 'Part des étrangers',
    'born-abroad': "Nés à l'étranger",
    'age-0-17': '0–17 ans',
    'age-18-34': '18–34 ans',
    'age-35-49': '35–49 ans',
    'age-50-64': '50–64 ans',
    'age-65': AGE_65,
    density: 'Habitants par km²',
    fdp: 'PLR',
    centre: "Le Centre (jusqu'en 2020 PDC et PBD)",
    sp: 'PS',
    svp: 'UDC',
    glp: 'PVL',
    greens: 'Verts',
    'other-parties': 'Autres partis',
    german: 'Allemand',
    french: 'Français',
    italian: 'Italien',
    romansh: 'Romanche',
    reformed: 'Évangéliques réformés',
    catholic: 'Catholiques romains',
    'no-religion': 'Sans appartenance religieuse',
    'higher-education': 'Haute école ou formation professionnelle supérieure',
    'compulsory-education': 'Scolarité obligatoire ou aucune formation',
    'owner-occupied': 'Logements occupés par leur propriétaire',
    'single-family-houses': 'Maisons individuelles',
    jobs: 'Emplois pour 100 habitants',
    'primary-sector': 'Emplois du secteur primaire',
    'secondary-sector': 'Emplois du secteur secondaire',
    'tertiary-sector': 'Emplois du secteur tertiaire',
    area: 'Surface',
    cattle: 'Bovins par habitant',
    farms: "Exploitations agricoles pour 1'000 habitants",
    'organic-farmland': 'Part bio de la surface agricole utile',
  },
  PANEL_HEADING: 'Caractéristiques de la commune',
  PANEL_PROMPT: 'Cliquez sur une commune pour voir ses caractéristiques.',
  PANEL_LOADING: 'Les caractéristiques sont en cours de chargement …',
  PANEL_FAILED: 'Les caractéristiques ne peuvent pas être chargées.',
  NO_FIGURE: 'pas de données',
  populationHeading: (year) => `Population fin ${String(year)}`,
  electionHeading: (year) => `Élection du Conseil national ${String(year)}`,
  languagesHeading: (year) => `Langue principale, recensement ${String(year)}`,
  religionHeading: (year) => `Religion, recensement ${String(year)}`,
  educationHeading: (year) => `Formation, recensement ${String(year)}`,
  housingHeading: (year) => `Logement, recensement ${String(year)}`,
  jobsHeading: (year) => `Travail fin ${String(year)}`,
  GROUP: {
    population: 'Population',
    election: 'Élection du Conseil national',
    languages: 'Langue principale',
    religion: 'Religion',
    education: 'Formation',
    housing: 'Logement',
    jobs: 'Travail',
    land: 'Surface et agriculture',
  },
  ofDate: (name, date) => `${name} (${date})`,
  characteristic: (name, value) => `${name}\u00a0: ${value}`,
  CHARACTERISTICS_SOURCES:
    'Sources\u00a0: OFS (STATPOP, STATENT, élections au Conseil national, recensement fédéral de la ' +
    'population 2000, relevé des structures agricoles)\u202f; swisstopo (swissBOUNDARIES3D 2026).',

  // The comparison of two votes (spec vote-comparison).
  COMPARE_HEADING: 'Comparer deux votations',
  COMPARE_ENTRY,
  FIRST_VOTE: 'Première votation',
  SECOND_VOTE: 'Deuxième votation',
  REAL_RESULT: 'Vrai résultat',
  VOTE_LOADING: 'Les résultats sont en cours de chargement.',
  VOTE_FAILED: 'Les résultats de cette votation ne peuvent pas être chargés.',
  SAME_MUNICIPALITIES:
    'Les communes sont choisies selon les chiffres de la première votation\u202f; les mêmes ' +
    'communes comptent dans les deux votations.',
  COMPARE_LINK: 'Comparer avec une autre votation',
  COMPARE_PROMPT:
    'Choisissez deux votations. Les communes que vous choisirez ensuite comptent dans les deux.',

  // The limits (spec limits).
  populationDate: (year) => `fin ${String(year)}`,
  censusDate: (year) => `recensement ${String(year)}`,
  limitLabel: (name, date, lower, upper) => `${name} (${date})\u00a0: de ${lower} à ${upper}`,
  LIMITS_HEADING,
  THOUGHT_EXPERIMENT:
    "Une expérience de pensée\u00a0: voici l'issue qu'aurait eue la votation si seules les communes " +
    'choisies avaient voté.',
  ADD_LIMIT,
  CHOOSE: '–',
  REMOVE_LIMIT,
  lowerBound: (name) => `Limite inférieure\u00a0: ${name}`,
  upperBound: (name) => `Limite supérieure\u00a0: ${name}`,
  ABROAD_SWITCH:
    "Compter les Suissesses et Suisses de l'étranger (dans chaque canton où il reste une " +
    'commune)',
  LIMITS_FAILED: 'Sans les caractéristiques, aucune commune ne peut être choisie.',
  unusableParts: (parts) =>
    `Ces indications de l'adresse n'ont pas pu être appliquées\u00a0: ${parts.map((part) => `«\u00a0${part}\u00a0»`).join(', ')}.`,
  removeLimit: (name) => `${REMOVE_LIMIT}\u00a0: ${name}`,
  WITH_SELECTION,
  SELECTION_PLACE:
    'Dès que vous fixez une limite pour une caractéristique, le résultat des communes ' +
    "restantes s'affiche ici.",
  LEGEND_SET_ASIDE: 'Pas dans la sélection',
  SET_ASIDE: 'Pas dans la sélection.',
  remainingCount: (remaining, all) =>
    `Dans la sélection\u00a0: ${remaining} des ${all} communes avec un résultat propre.`,
  NOTHING_REMAINS: 'Il ne reste aucune commune avec un résultat propre.',
  BACK_TO_REAL,
  NEEDS_SCRIPT:
    "Sans JavaScript, cette page n'affiche que le vrai résultat. Pour choisir des communes, activez JavaScript.",
  CLOSE_LIST: 'Fermer',

  // The reading guide (spec reading-guide).
  GUIDE_HEADING: 'Guide de lecture',
  GUIDE_LINK: 'Guide de lecture et sources',
  GUIDE_SECTIONS: [
    {
      heading: "De quoi s'agit-il\u202f?",
      paragraphs: [
        "Lors d'une votation populaire, les voix de toutes les communes comptent. Ce site pose " +
          "une question hypothétique\u00a0: quelle aurait été l'issue d'une votation si seule " +
          'une partie des communes avait voté\u202f? Par exemple seulement les villes, ' +
          'seulement les communes où vivent beaucoup de jeunes, ou seulement celles où un ' +
          'parti est fort.',
        "C'est vous qui décidez quelles communes comptent. Le site recalcule aussitôt le " +
          'résultat, selon les mêmes règles que le jour du vote. Vous voyez ainsi où un objet ' +
          "a trouvé ses voix, et s'il aurait connu une autre issue sans certaines communes.",
      ],
    },
    {
      heading: 'Un exemple\u00a0: la loi sur le CO2',
      paragraphs: [
        'Le 13\u00a0juin 2021, la Suisse a rejeté de justesse la loi sur le CO2, avec 48.41% de oui.',
        "Supposons que seule la moitié la plus jeune des communes ait voté\u00a0: les 1'061 " +
          "communes sur 2'105 où 19.20% des habitants au plus ont 65 ans ou plus. La loi " +
          'aurait alors été acceptée, avec 50.35% de oui.',
      ],
      link: "Voir l'exemple",
      after: [
        'En haut de la page figure le vrai résultat, au-dessous le nouveau\u00a0: ' +
          `«\u00a0${WITH_SELECTION}\u00a0». Sur la carte, les autres communes sont en gris ` +
          'foncé\u00a0: elles ne comptent pas. Déplacez le point de droite du curseur ' +
          `«\u00a0${AGE_65}\u00a0», et la carte et le résultat suivent aussitôt.`,
      ],
    },
    {
      heading: 'Comment procéder',
      paragraphs: [],
      steps: [
        "Choisissez une votation sur la page d'accueil.",
        `Sous «\u00a0${LIMITS_HEADING}\u00a0», appuyez sur «\u00a0${ADD_LIMIT}\u00a0» et ` +
          `choisissez-en une, par exemple «\u00a0${AGE_65}\u00a0». Les caractéristiques ` +
          'décrivent les communes\u00a0: combien de personnes y vivent, leur âge, les partis ' +
          "qu'elles élisent, et d'autres encore.",
        'Sous la caractéristique apparaît un curseur à deux points. Les barres au-dessus ' +
          'montrent combien de communes se trouvent à chaque valeur. Déplacez les ' +
          'points\u00a0: seules comptent les communes dont la valeur se situe entre les deux ' +
          'points.',
        "Ajoutez d'autres caractéristiques si vous le souhaitez. Une commune ne compte alors " +
          'que si elle se situe entre les points pour chaque caractéristique.',
        'Cliquez ou touchez une commune sur la carte pour voir ses caractéristiques. Sa valeur ' +
          'est alors marquée sur chaque curseur.',
        `«\u00a0${BACK_TO_REAL}\u00a0» annule la sélection.`,
      ],
      after: [
        "L'adresse de la page retient votre sélection\u00a0: qui l'ouvre voit la même " +
          `sélection. Sous «\u00a0${COMPARE_ENTRY}\u00a0», vous appliquez une sélection à deux ` +
          'votations.',
      ],
    },
    {
      heading: 'Lire le résultat',
      paragraphs: [
        "En haut de la page d'une votation figure son résultat officiel. Ce n'est que lorsque " +
          "vous choisissez des communes qu'un second résultat, recalculé, apparaît " +
          `au-dessous\u00a0: «\u00a0${WITH_SELECTION}\u00a0». Le vrai résultat reste affiché.`,
        'Le nouveau résultat ne compte que les voix des communes de la sélection, selon les ' +
          "mêmes règles que le vrai\u00a0: il faut la majorité du peuple et, là où l'objet le " +
          'requiert, la majorité des cantons. Les communes hors de la sélection sont en gris ' +
          'foncé sur la carte.',
        "Un canton dans lequel il ne reste aucune commune n'a pas de voix. La majorité des " +
          "cantons requiert alors moins de voix des cantons. S'il ne reste aucune commune, " +
          "l'objet est rejeté.",
      ],
    },
    {
      heading: 'Ce que la sélection ne montre pas',
      paragraphs: [
        "L'exemple ne dit pas que les jeunes ont voté oui. La sélection garde ou écarte des " +
          'communes entières avec toutes leurs voix. Dans les communes plus jeunes aussi, des ' +
          'personnes de plus de 65 ans votent, et leurs voix comptent.',
        'La sélection montre donc comment certaines communes ont voté, et non certaines ' +
          "personnes. Et ce n'est pas une prévision\u00a0: elle ne dit rien de l'issue d'une " +
          'autre votation.',
      ],
    },
    {
      heading: "Suissesses et Suisses de l'étranger",
      paragraphs: [
        '11 ou 12 cantons comptent séparément les voix de leurs Suissesses et Suisses de ' +
          "l'étranger, soit 1.0% à 1.6% des voix valables. Ces personnes n'habitent dans " +
          "aucune commune\u00a0: elles ne figurent donc pas sur la carte et n'ont pas de " +
          'caractéristiques.',
        "Le commutateur «\u00a0Compter les Suissesses et Suisses de l'étranger\u00a0» détermine si leurs " +
          'voix entrent dans la sélection. Elles ne comptent que dans un canton où il reste ' +
          'encore une commune.',
      ],
    },
    {
      heading: 'Communes sans résultat propre ou sans données',
      paragraphs: [
        "Quelques rares communes n'ont pas de résultat propre\u00a0: leurs voix sont comptées avec " +
          "celles d'une autre commune. Elles sont hachurées sur la carte. Que la sélection les " +
          'garde ou les écarte ne change rien au résultat.',
        'Pour quelques petites communes du canton de Berne, la force des partis manque. Pour ' +
          "les emplois d'un secteur, les données manquent là où l'OFS ne publie pas le chiffre, " +
          "et pour la part bio, là où il n'y a pas de surface agricole utile. Une commune sans " +
          'données est écartée dès que la limite de cette caractéristique est resserrée.',
      ],
    },
    {
      heading: 'Les caractéristiques',
      paragraphs: [
        'Pour une votation, la population, les emplois, les bovins et les exploitations ' +
          'agricoles sont ceux de la dernière année avant le jour du vote, et la force des ' +
          'partis celle de la dernière élection du Conseil national qui le précède. La langue ' +
          'principale, la religion, la formation et le logement proviennent du recensement de ' +
          '2000, la surface est celle de 2026. Si les chiffres de la dernière année ne sont pas ' +
          'encore publiés, ce sont les plus récents qui comptent.',
        'Les emplois sont ceux des établissements situés dans la commune, où que vivent les ' +
          'personnes qui les occupent. Pour la langue principale, la religion, la formation et ' +
          "le logement, il n'existe pas de chiffres plus récents pour chaque commune.",
        "Une limite compare les valeurs telles qu'elles figurent pour la commune. Pour " +
          '«\u00a0Habitants\u00a0», «\u00a0Habitants par km²\u00a0», «\u00a0Emplois pour 100 ' +
          'habitants\u00a0», «\u00a0Surface\u00a0», «\u00a0Bovins par habitant\u00a0» et ' +
          "«\u00a0Exploitations agricoles pour 1'000 habitants\u00a0», les valeurs vont du " +
          'très petit au très grand. Leurs curseurs avancent donc à petits pas pour les ' +
          'petites valeurs et à grands pas pour les grandes.',
      ],
    },
  ],
  SOURCES_HEADING: 'Sources',
  SOURCE_VOTES:
    'Résultats des votations\u00a0: Office fédéral de la statistique (OFS), votations populaires ' +
    'fédérales, résultats par commune\u202f; Chancellerie fédérale, résultats validés dans la Feuille ' +
    'fédérale.',
  sourceMap: (date, lakesSet) =>
    'Communes et carte\u00a0: OFS, Répertoire officiel des communes de Suisse et limites communales ' +
    `généralisées, état au ${date}\u202f; OFS, ThemaKart ${String(lakesSet)} (lacs).`,
  SOURCE_CHARACTERISTICS:
    'Caractéristiques\u00a0: OFS, STATPOP\u202f; OFS, STATENT\u202f; OFS, élections au Conseil national\u202f; OFS, ' +
    'recensement fédéral de la population 2000\u202f; OFS, relevé des structures agricoles\u202f; ' +
    'swisstopo, swissBOUNDARIES3D 2026.',
  SOURCE_SUMMARIES:
    "Descriptions des objets\u00a0: rédigées par ce site d'après les «\u00a0Explications du Conseil " +
    'fédéral\u00a0»\u202f; ce ne sont pas des textes officiels. Un lien sous chaque description mène aux ' +
    "explications, pour les votations jusqu'en mars 2015 aux copies de Swissvotes (Université " +
    'de Berne).',
  SOURCES_FILE: 'Tous les fichiers lus et leurs requêtes\u00a0:',
};
