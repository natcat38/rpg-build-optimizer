import { describe, expect, it } from 'vitest';
import { CHARACTERS, TEAMS } from './data';
import { MODES, planMode, sharedWeapons, type Planned } from './modes';
import type { Account } from './rank';
import type { Answers } from './types';

const [wastes, matrix] = MODES;
const own = (
  keys: string[],
  answers: Record<string, Partial<Answers>> = {},
): Account => ({
  characters: Object.fromEntries(
    keys.map((k) => [k, { skills: {}, ...answers[k] }]),
  ),
  gear: {},
});
const everyone = own(Object.keys(CHARACTERS));
const teams = (plan: Planned[]) => plan.map((p) => p.team.id);
const uses = (plan: Planned[]) => {
  const n: Record<string, number> = {};
  for (const p of plan)
    for (const m of p.members) n[m.characterKey] = (n[m.characterKey] ?? 0) + 1;
  return n;
};

describe('mode plans', () => {
  it('name only real teams, each with something to equip', () => {
    const ids = TEAMS.map((t) => t.id);
    for (const { fights, picks } of MODES) {
      expect(ids).toEqual(expect.arrayContaining(Object.keys(picks)));
      for (const id of fights.flatMap((f) => f.best))
        expect(picks[id], id).toBeTruthy();
    }
  });

  it('gives each half the best listed team, with nobody in both', () => {
    const plan = planMode(wastes, everyone);
    expect(teams(plan)).toEqual(['sigrika', 'hsin-unison']);
    expect(Math.max(...Object.values(uses(plan)))).toBe(1);
  });

  it('takes the next listed team when the best one cannot be filled', () => {
    const plan = planMode(
      wastes,
      own([
        'hiyuki',
        'lucilla',
        'suisui',
        'aemeath',
        'lynae',
        'mornye',
        'sigrika',
      ]),
    );
    expect(teams(plan)).toEqual(['hiyuki', 'aemeath-rupture']);
  });

  it('fills all six Matrix fights, reusing only the supports', () => {
    const plan = planMode(matrix, everyone);
    expect(plan).toHaveLength(6);
    expect(teams(plan).slice(1, 4)).toEqual([
      'aemeath-rupture',
      'luuk-herssen',
      'hsin-unison',
    ]);
    for (const [key, n] of Object.entries(uses(plan)))
      expect(n, key).toBeLessThanOrEqual(matrix.twice.includes(key) ? 2 : 1);
  });

  it('never sends a main damage dealer at a boss that resists them, unless listed', () => {
    for (const { fight, team, members } of planMode(matrix, everyone))
      if (!fight.best.includes(team.id))
        expect(CHARACTERS[members[0].characterKey].element).not.toBe(
          fight.resists,
        );
  });

  it('fills what it can, and nothing for a new player', () => {
    expect(planMode(matrix, own([]))).toEqual([]);
    expect(
      teams(planMode(matrix, own(['hiyuki', 'lucilla', 'suisui']))),
    ).toEqual(['hiyuki']);
  });

  it('keeps the player’s own pick for a slot', () => {
    const plan = planMode(wastes, {
      ...everyone,
      swaps: { 'sigrika:2': 'ciaccona' },
    });
    expect(plan[0].members[2].characterKey).toBe('ciaccona');
  });

  it('uses a support who can fight twice before someone who cannot', () => {
    const plan = planMode(
      matrix,
      own([
        'hiyuki',
        'lucilla',
        'suisui',
        'chisa',
        'yangyang-xuanling',
        'lynae',
      ]),
    );
    expect(plan[0].members[2].characterKey).toBe('suisui');
  });

  it('passes over a character who is far behind, not one nearly done', () => {
    const skills = (n: number) => ({
      level: 80,
      weapon: "Nightmare's Desire",
      skills: { basic: n, skill: n, forte: n, liberation: n, intro: n },
    });
    const second = (n: number) =>
      planMode(
        matrix,
        own(
          ['hiyuki', 'lucilla', 'suisui', 'aemeath', 'anna', 'lynae', 'mornye'],
          {
            anna: skills(n),
          },
        ),
      )[1].members[1].characterKey;
    expect(second(6)).toBe('lynae');
    expect(second(8)).toBe('anna');
  });

  it('spots one weapon needed by two teams', () => {
    const plan = planMode(
      matrix,
      own(Object.keys(CHARACTERS), {
        hiyuki: { weapon: 'Emerald of Genesis' },
        aemeath: { weapon: 'Emerald of Genesis' },
        suisui: { weapon: 'Variation' },
      }),
    );
    expect(sharedWeapons(plan)).toEqual([
      ['Emerald of Genesis', ['hiyuki', 'aemeath']],
    ]);
  });

  it('plans quickly for any mix of characters', () => {
    const keys = Object.keys(CHARACTERS);
    const started = performance.now();
    for (let i = 0; i < keys.length; i++)
      planMode(matrix, own(keys.filter((_, k) => (k + i) % 4 !== 0)));
    expect((performance.now() - started) / keys.length).toBeLessThan(250);
  });
});
