import { describe, it, expect } from 'vitest';
import { agree } from './compare';
import { BUILDS, TEAMS } from './data';
import {
  applyStep,
  firstStep,
  lineup,
  nextStep,
  orderTeams,
  type Account,
  type Step,
} from './rank';
import type { Answers, Build, GearAnswers, GuideBuild } from './types';
import { boxOf } from './words';

const [TEAM] = TEAMS;
const DONE: Answers = {
  level: 90,
  weapon: 'Variation',
  skills: { forte: 10, liberation: 10, intro: 10 },
};
const GOOD: GearAnswers = { set: true, mainStats: true };

/** Everyone finished, with changes on top. */
function account(
  hsin: Partial<Answers> = {},
  suoming: Partial<Answers> = {},
  gear: GearAnswers = GOOD,
): Account {
  return {
    characters: {
      hsin: { ...DONE, weapon: 'Stringmaster', ...hsin },
      suoming: { ...DONE, weapon: 'Red Spring', ...suoming },
      'the-shorekeeper': DONE,
    },
    gear: {
      'hsin-unison': gear,
      'suoming-unison': GOOD,
      'the-shorekeeper': GOOD,
    },
  };
}
const hsinStep = (a: Account) => firstStep(lineup(TEAM, a)[0]);
const teamStep = (a: Account) => {
  const next = nextStep(lineup(TEAM, a));
  return next && { who: next.member.characterKey, ...next.step };
};
const skills = (forte: number, liberation: number, intro: number) => ({
  skills: { forte, liberation, intro },
});

describe('first step for one character', () => {
  it.each<[string, Partial<Answers>, GearAnswers, Step]>([
    ['low level', { level: 79 }, GOOD, { kind: 'level', to: 80 }],
    [
      'listed weapon spare',
      { weapon: 'other', spareWeapon: 'Augment' },
      GOOD,
      { kind: 'equip', weapon: 'Augment' },
    ],
    [
      'one skill behind',
      skills(6, 6, 4),
      GOOD,
      { kind: 'skills', to: 6, low: ['intro'] },
    ],
    [
      'skills level with each other',
      skills(6, 6, 6),
      GOOD,
      { kind: 'skills', to: 8, low: ['forte', 'liberation', 'intro'] },
    ],
    [
      'one skill short of the cap',
      skills(10, 9, 10),
      GOOD,
      { kind: 'skills', to: 10, low: ['liberation'] },
    ],
    ['wrong set', {}, { set: false }, { kind: 'set' }],
    [
      'wrong main stats',
      {},
      { set: true, mainStats: false },
      { kind: 'mains' },
    ],
    [
      'nothing listed owned',
      { weapon: 'other', spareWeapon: 'none' },
      GOOD,
      { kind: 'buy', weapon: 'Augment' },
    ],
    ['only level 90 left', { level: 80 }, GOOD, { kind: 'level', to: 90 }],
    ['all done', {}, GOOD, { kind: 'small' }],
  ])('%s', (_, hsin, gear, want) => {
    expect(hsinStep(account(hsin, {}, gear))).toEqual(want);
  });

  it.each<[string, Partial<Answers>, GearAnswers, Step]>([
    ['level', { level: undefined }, GOOD, { kind: 'ask', part: 'level' }],
    ['weapon', { weapon: undefined }, GOOD, { kind: 'ask', part: 'weapon' }],
    [
      'spare weapon',
      { weapon: 'other' },
      GOOD,
      { kind: 'ask', part: 'spareWeapon' },
    ],
    [
      'skill',
      { skills: { forte: 10, intro: 10 } },
      GOOD,
      { kind: 'ask', part: 'skill', skill: 'liberation' },
    ],
    ['set', {}, {}, { kind: 'ask', part: 'set' }],
    ['main stats', {}, { set: true }, { kind: 'ask', part: 'mains' }],
  ])('asks for a blank %s', (_, hsin, gear, want) => {
    expect(hsinStep(account(hsin, {}, gear))).toEqual(want);
  });

  it('asks only for the skills both guides rank', () => {
    const [, suoming, shorekeeper] = lineup(TEAM, account());
    expect(suoming.agreed.skills).toEqual(['forte', 'intro']);
    expect(shorekeeper.agreed.skills).toEqual(['intro']);
  });
});

describe('next step for the team', () => {
  it('swaps to a better spare, and never calls a weaker weapon done', () => {
    const member = (spareWeapon?: string) =>
      lineup(TEAMS[0], account({ weapon: 'Jinzhou Keeper', spareWeapon }))[0];
    expect(boxOf(member(), 'weapon').status).toBe('ok');
    expect(boxOf(member('none'), 'weapon').status).toBe('ok');
    expect(firstStep(member('Stringmaster'))).toEqual({
      kind: 'equip',
      weapon: 'Stringmaster',
    });
  });

  it("puts the damage dealer's paid weapon before a teammate's level", () => {
    const a = account({ weapon: 'other', spareWeapon: 'none' }, { level: 1 });
    expect(teamStep(a)).toMatchObject({ who: 'hsin', kind: 'buy' });
  });

  it("leaves the damage dealer's level 90 until the team is done", () => {
    expect(teamStep(account({ level: 80 }, { level: 70 }))).toMatchObject({
      who: 'suoming',
      to: 80,
    });
    expect(teamStep(account({ level: 80 }, { level: 80 }))).toMatchObject({
      who: 'hsin',
      to: 90,
    });
  });

  it('never sends a teammate to 90', () => {
    expect(teamStep(account({}, { level: 80 }))?.kind).toBe('small');
  });

  it('skips characters she does not have', () => {
    const a = account({ level: 1 }, { level: 2 });
    delete a.characters.hsin;
    expect(teamStep(a)?.who).toBe('suoming');
    expect(
      nextStep(lineup(TEAM, { characters: {}, gear: {} })),
    ).toBeUndefined();
  });

  it('reaches the end without repeating a step', () => {
    const a = account(
      { level: 1, weapon: 'other', spareWeapon: 'none', ...skills(1, 1, 1) },
      { level: 1, weapon: 'other', spareWeapon: 'Lumingloss' },
      { set: false },
    );
    const seen: string[] = [];
    for (;;) {
      const next = nextStep(lineup(TEAM, a))!;
      if (next.step.kind === 'small') break;
      const key = JSON.stringify([next.member.characterKey, next.step]);
      expect(seen).not.toContain(key);
      seen.push(key);
      const after = applyStep(next.member, next.step);
      a.characters[next.member.characterKey] = after.answers;
      a.gear[next.member.build.id] = after.gear;
    }
    expect(seen).toHaveLength(9);
  });
});

describe('comparing two guides', () => {
  const [base] = BUILDS['hsin-unison'].guides;
  const pair = (a: Partial<GuideBuild>, b: Partial<GuideBuild>): Build => ({
    id: 'x',
    characterKey: 'hsin',
    guides: [
      { ...base, ...a },
      { ...base, ...b },
    ],
  });

  it('lists every weapon, with shared ones first', () => {
    const b = pair(
      { weapons: ['Stringmaster', 'Augment'] },
      { weapons: ['Variation', 'Augment'] },
    );
    expect(agree(b).weapons).toEqual(['Augment', 'Stringmaster', 'Variation']);
  });

  it('does not call a shorter skill list a disagreement', () => {
    const short = agree(pair({}, { topSkills: ['forte'] }));
    expect(short).toMatchObject({ skills: ['forte'], skillsDiffer: false });
    const other = agree(pair({}, { topSkills: ['forte', 'basic', 'intro'] }));
    expect(other).toMatchObject({
      skills: ['forte', 'intro'],
      skillsDiffer: true,
    });
  });

  it('gives no gear step when the guides share no set', () => {
    const build = pair({}, { sets: ['Moonlit Clouds'] });
    const [hsin] = lineup(TEAM, account({}, {}, { set: false }));
    expect(firstStep({ ...hsin, build, agreed: agree(build) }).kind).toBe(
      'small',
    );
  });

  it('leaves a main stat empty when the guides share none', () => {
    const b = pair({}, { mainStats: { ...base.mainStats, cost4: ['HP%'] } });
    expect(agree(b).mainStats.cost4).toEqual([]);
    expect(agree(b).mainStats.cost1).toEqual(['ATK%']);
  });
});

describe('team order', () => {
  const ids = (today: string, a: Account, teams = TEAMS) =>
    orderTeams(teams, a, today).map((t) => t.id);
  const nobody: Account = { characters: {}, gear: {} };

  it('puts teams the player can field first, and ties in list order', () => {
    const a = {
      ...nobody,
      characters: { jingran: DONE, iuno: DONE, 'the-shorekeeper': DONE },
    };
    expect(ids('2027-01-01', a)[0]).toBe('jingran');
    expect(ids('2027-01-01', nobody)).toEqual(TEAMS.map((t) => t.id));
  });

  it('moves a team to the bottom the day after its review date', () => {
    const [old, ...rest] = TEAMS;
    const teams = [{ ...old, reviewBy: '2027-01-10' }, ...rest];
    expect(ids('2027-01-10', nobody, teams)[0]).toBe(old.id);
    expect(ids('2027-01-11', nobody, teams).pop()).toBe(old.id);
  });
});
