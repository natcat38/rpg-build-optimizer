/**
 * Proves the damage tests can detect a wrong number (`npm run damage:check`, CI).
 *
 * Each mutant breaks one constant or factor in memory, reruns the damage tests,
 * and must turn them red. `outside` mutants must be caught by a test whose
 * expected values come from outside this repo; `internal` ones are caught only
 * by our own arithmetic, and are printed so the gap stays visible (ADR-0027).
 */
import { readFileSync } from 'fs';
import { startVitest } from 'vitest/node';

const FORMULA = 'src/damage/formula.ts';
const PROFILES = 'src/damage/profiles.ts';
const SET_BONUSES = 'src/damage/setBonuses.ts';
const CONTEXT = 'src/optimizer/context.ts';
const ADAPTER = 'src/game/genshin/adapter.ts';
const OUTSIDE_TESTS = [
  'src/damage/reference.test.ts',
  'src/damage/multiplierSources.test.ts',
  'src/damage/setBonusSources.test.ts',
  'src/game/genshin/statSources.test.ts',
];
const INTERNAL_TESTS = ['src/damage/formula.test.ts'];

interface Mutant {
  name: string;
  file: string;
  from: string;
  to: string;
  evidence: 'outside' | 'internal';
}

const formula = (
  name: string,
  from: string,
  to: string,
  evidence: Mutant['evidence'] = 'outside',
): Mutant => ({ name, file: FORMULA, from, to, evidence });

const MUTANTS: Mutant[] = [
  formula('flat stat counted twice', '(t[stat] ?? 0) - b', 't[stat] ?? 0'),
  formula('crit damage halved', '* (cd / 100)', '* (cd / 200)'),
  formula('enemy DEF constant', '(enemyLevel + 100)', '(enemyLevel + 120)'),
  formula('RES below 0%', '1 - res / 2', '1 - res'),
  formula('RES 0-75%', 'return 1 - res;', 'return 1 - res / 2;'),
  formula('RES above 75%', '4 * res + 1', '4 * res', 'internal'),
  formula('amplifying EM numerator', '2.78 * em', '2.6 * em'),
  formula('amplifying EM denominator', '1400 + em', '1500 + em'),
  formula('strong amplify factor', "'vaporize-2x': 2,", "'vaporize-2x': 1.9,"),
  formula(
    'weak amplify factor',
    "'vaporize-1.5x': 1.5,",
    "'vaporize-1.5x': 1.4,",
  ),
  formula(
    'weak melt factor',
    "'melt-1.5x': 1.5,",
    "'melt-1.5x': 1.4,",
    'internal',
  ),
  formula('aggravate factor', 'aggravate: 1.15', 'aggravate: 1.25'),
  formula('spread factor', 'spread: 1.25', 'spread: 1.15'),
  formula('additive EM numerator', '5 * em', '4 * em', 'internal'),
  formula('additive EM denominator', '1200 + em', '1300 + em', 'internal'),
  formula('level 90 reaction base', '90: 1446.8535', '90: 1400'),
  formula('DMG bonus ignored', 'baseDmg * (1 + bonus)', 'baseDmg'),
  {
    name: 'mistyped talent multiplier',
    file: PROFILES,
    from: 'multiplier: 13.4458',
    to: 'multiplier: 13.4548',
    evidence: 'outside',
  },
  {
    name: 'wrong scaling stat',
    file: PROFILES,
    from: "scaling: 'hp',\n        multiplier: 13.4458",
    to: "scaling: 'atk',\n        multiplier: 13.4458",
    evidence: 'outside',
  },
  {
    name: 'set bonus counted twice',
    file: SET_BONUSES,
    from: 'hitDmg: { charged: 40, normal: 40, plunge: 40 }',
    to: 'hitDmg: { charged: 80, normal: 40, plunge: 40 }',
    evidence: 'outside',
  },
  {
    name: 'off-element set bonus counted',
    file: CONTEXT,
    from: 'offElement ? {} : s.twoPiece',
    to: 's.twoPiece',
    evidence: 'outside',
  },
  {
    name: 'base CRIT Rate missing',
    file: ADAPTER,
    from: '(out.crit_rate ?? 0) + 5',
    to: '(out.crit_rate ?? 0) + 0',
    evidence: 'outside',
  },
];

const read = (file: string) =>
  readFileSync(file, 'utf-8').replaceAll('\r\n', '\n');

/** Runs the given tests, optionally with one mutant applied, and says whether any failed. */
async function testsFail(tests: string[], mutant?: Mutant): Promise<boolean> {
  let applied = false;
  const vitest = await startVitest(
    'test',
    tests,
    {
      watch: false,
      environment: 'node',
      setupFiles: [],
      fsModuleCache: false,
      reporters: [{}],
    },
    {
      plugins: mutant && [
        {
          name: 'damage-mutant',
          enforce: 'pre',
          transform(code, id) {
            if (!id.split('?')[0].endsWith(mutant.file)) return;
            applied = true;
            return code
              .replaceAll('\r\n', '\n')
              .replace(mutant.from, () => mutant.to);
          },
        },
      ],
    },
  );
  const modules = vitest.state.getTestModules();
  await vitest.close();
  if (modules.length !== tests.length)
    throw new Error(
      `expected ${tests.length} test files, ran ${modules.length}`,
    );
  if (mutant && !applied)
    throw new Error(`mutant "${mutant.name}" was never applied`);
  // A file that cannot load is red too, but proves nothing about the numbers.
  if (modules.some((m) => m.errors().length > 0))
    throw new Error(
      `a test file failed to load (${mutant?.name ?? 'baseline'})`,
    );
  return modules.some((m) => [...m.children.allTests('failed')].length > 0);
}

const problems: string[] = [];

for (const m of MUTANTS)
  if (read(m.file).split(m.from).length !== 2)
    problems.push(`"${m.name}": its text must occur exactly once in ${m.file}`);

if (
  problems.length === 0 &&
  (await testsFail([...OUTSIDE_TESTS, ...INTERNAL_TESTS]))
)
  problems.push('the damage tests already fail with no mutant applied');

if (problems.length === 0) {
  for (const m of MUTANTS) {
    const tests = m.evidence === 'outside' ? OUTSIDE_TESTS : INTERNAL_TESTS;
    const caught = await testsFail(tests, m);
    console.log(
      `${caught ? 'caught' : 'MISSED'}  ${m.evidence.padEnd(8)}  ${m.name}`,
    );
    if (!caught)
      problems.push(`"${m.name}" was not caught by ${tests.join(', ')}`);
  }
}

// startVitest sets a failing exit code for every caught mutant, so set it last.
process.exitCode = problems.length ? 1 : 0;
if (problems.length)
  console.error(`damage:check failed\n  ${problems.join('\n  ')}`);
else {
  const outside = MUTANTS.filter((m) => m.evidence === 'outside').length;
  console.log(
    `damage:check OK — ${MUTANTS.length} deliberate errors caught, ${outside} by outside evidence.`,
  );
}
