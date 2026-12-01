// The guide's example (spec reading-guide, "The example"), recomputed from the data files: each
// language's example section states the figures the data give, so that an update that moves one
// fails here (design of rewrite-reading-guide, decision 4). The figures are those of
// investigations/limits.md, 9.
import { majoritiesNeeded } from 'calculation';
import { expect, test } from 'vitest';
import characteristicsFile from '../../static/data/characteristics.json';
import municipalitiesFile from '../../static/data/municipalities.json';
import votesFile from '../../static/data/votes.json';
import { withSelection } from './comparison.ts';
import { applyingTo, writeUnits } from './characteristics.ts';
import { formatCount, formatDate } from './format.ts';
import { GUIDE_EXAMPLE } from './guide-example.ts';
import { remainingOf, remainingUnder, trackOf, valueAt } from './limits.ts';
import { voteEntriesOf } from './result-map.ts';
import { selectionOf } from './share-link.ts';
import { LANGUAGES, textsOf } from './texts/index.ts';
import { judgedOfFile } from './vote-page.ts';
import type { CharacteristicsFile, Municipalities, VoteFile, Votes } from './vote-data.ts';

const characteristics = characteristicsFile as unknown as CharacteristicsFile;
const swissAbroad = Object.values((municipalitiesFile as unknown as Municipalities).swissAbroad);
const vote = (votesFile as Votes).votes.find((candidate) => candidate.id === GUIDE_EXAMPLE.vote);
const files = import.meta.glob<VoteFile>('../../static/data/votes/*.json', {
  eager: true,
  import: 'default',
});
const file = Object.values(files).find((candidate) => candidate.id === GUIDE_EXAMPLE.vote);
if (vote === undefined || file === undefined) throw new Error('the example has no vote');
const majorities = majoritiesNeeded(vote.kind);
if (majorities === 'not-calculated') throw new Error('the example is not judged');

const applying = applyingTo(characteristics, vote.date);
const { limits, abroadCounted, unusable } = selectionOf(GUIDE_EXAMPLE.selection, (definition) =>
  trackOf(definition, characteristics, applying),
);
const remaining = remainingUnder(characteristics.municipalities, limits);
const entries = voteEntriesOf(file, characteristics.municipalities, swissAbroad);
const withEntry = entries.cantons.flatMap((canton) =>
  canton.municipalities.map(([number]) => number),
);

test('the example is one limit, the Swiss abroad counted', () => {
  expect(unusable).toEqual([]);
  expect(abroadCounted).toBe(true);
  expect(limits.map(({ track }) => track.definition.key)).toEqual(['age-65']);
});

test("each language's example states the figures the data files give", () => {
  const [limit] = limits;
  for (const language of LANGUAGES) {
    const t = textsOf(language);
    const real = judgedOfFile('the example', file, majorities, t);
    const selected = withSelection(entries, majorities, remaining, abroadCounted, t).result;
    // The story the texts tell: the law failed, and with the selection it passes.
    expect(real.outcomeSide, 'the guide says the law failed').toBe('no');
    expect(selected.outcomeSide, 'the guide says the law passes with the selection').toBe('yes');
    const section = t.GUIDE_SECTIONS.find((candidate) => candidate.link !== undefined);
    if (section === undefined) throw new Error(`no example in ${language}`);
    const text = section.paragraphs.join(' ');
    const figures = [
      formatDate(vote.date, t),
      real.verdicts[0].figure,
      formatCount(remainingOf(withEntry, remaining)),
      formatCount(withEntry.length),
      writeUnits(limit.track.definition, valueAt(limit.track, limit.upper), t),
      selected.verdicts[0].figure,
    ];
    for (const figure of figures) {
      expect(text, `the ${language} example states ${figure}`).toContain(figure);
    }
  }
});
