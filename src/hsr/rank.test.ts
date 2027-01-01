import { describe, it, expect } from 'vitest';
import { agree } from './compare';
import { BUILDS, MODES, TEAMS } from './data';
import { goalsFor } from './optimise';
import {
  applyStep,
  firstStep,
  isOutOfDate,
  lineup,
  nextRaise,
  nextStep,
  type Account,
  type Member,
} from './rank';
import type { Answers, GearAnswers } from './types';
import { boxOf, describe as words, type Status } from './words';

const TEAM = TEAMS.find((t) => t.id === 'castorice')!;
const DONE: Answers = {
  level: 80,
  lightCone: 'Sweat Now, Cry Less',
  bonus: true,
  skills: { memoSkill: 6, memoTalent: 6, ultimate: 10 },
};
const RIGHT = { set: true, mainStats: true };
const STATS = { 'CRIT DMG': 190, 'CRIT Rate': 99, HP: 9000 };
const GOOD: GearAnswers = {
  relics: RIGHT,
  ornaments: RIGHT,
  speed: 94,
  stats: STATS,
};
const NO_CONE = { lightCone: 'other', spareLightCone: 'none' };
const LATER = { lightCone: 'other', spareLightCone: 'later' };

const castorice = (a: Partial<Answers> = {}, g: GearAnswers = {}): Member =>
  lineup(TEAM, {
    characters: { castorice: { ...DONE, ...a } },
    gear: { castorice: { ...GOOD, ...g } },
  })[0];

describe('first step for one character', () => {
  const WRONG = { set: false };
  it.each<[string, Partial<Answers>, GearAnswers, string]>([
    ['blank level', { level: undefined }, {}, 'ask level'],
    ['low level first', { level: 79, bonus: false }, {}, 'level level'],
    ['blank light cone', { lightCone: undefined }, {}, 'ask lightCone'],
    ['blank spare light cone', { lightCone: 'other' }, {}, 'ask lightCone'],
    [
      'owned light cone before skills',
      {
        lightCone: 'other',
        spareLightCone: 'Victory In a Blink',
        bonus: false,
      },
      {},
      'equip lightCone',
    ],
    [
      'free light cone before skills',
      { ...NO_CONE, bonus: false },
      {},
      'buy lightCone',
    ],
    [
      'skills before a free light cone that can wait',
      { ...LATER, bonus: false },
      {},
      'bonus skills',
    ],
    ['blank bonus', { bonus: undefined }, {}, 'ask skills'],
    [
      'bonus abilities before levels',
      { bonus: false, skills: {} },
      {},
      'bonus skills',
    ],
    ['blank skill', { skills: { memoSkill: 6 } }, {}, 'ask skills'],
    [
      'skills before relics',
      { skills: { ...DONE.skills, ultimate: 9 } },
      { relics: WRONG },
      'skills skills',
    ],
    [
      'relics before ornaments',
      {},
      { relics: WRONG, ornaments: WRONG },
      'set relics',
    ],
    [
      'relic stats',
      {},
      { relics: { set: true, mainStats: false } },
      'mains relics',
    ],
    ['blank relics', {}, { relics: {} }, 'ask relics'],
    [
      'ornaments before Speed',
      {},
      { ornaments: WRONG, speed: 120 },
      'set relics',
    ],
    ['blank Speed', {}, { speed: undefined }, 'ask stats'],
    ['95 is not under 95', LATER, { speed: 95 }, 'speed stats'],
    ['a free light cone that can wait comes last', LATER, {}, 'buy lightCone'],
    ['blank stats', {}, { stats: { HP: 9000 } }, 'ask stats'],
    ['a short stat', {}, { stats: { ...STATS, HP: 8000 } }, 'stat stats'],
    ['nothing left', {}, {}, 'small undefined'],
  ])('%s', (_, a, g, want) => {
    const step = firstStep(castorice(a, g));
    expect(`${step.kind} ${step.part}`).toBe(want);
  });

  it('offers the free light cone before the battle pass one', () => {
    expect(castorice().forSale).toBe('Victory In a Blink');
  });

  it('leaves a light cone that costs money until the end', () => {
    const m = castorice({ ...NO_CONE, bonus: false });
    m.forSale = 'Sweat Now, Cry Less';
    expect(firstStep(m).kind).toBe('bonus');
    m.answers.bonus = true;
    expect(firstStep(m).kind).toBe('buy');
  });

  it('asks for Speed again after new gear', () => {
    const m = castorice({}, { ornaments: { set: false } });
    expect(applyStep(m, firstStep(m)).gear).toEqual({
      relics: RIGHT,
      ornaments: RIGHT,
      speed: undefined,
      stats: undefined,
      body: undefined,
      rope: undefined,
    });
  });
});

describe('skill stops', () => {
  it.each([
    [3, 6, { memoSkill: 4 }],
    [4, 6, { memoSkill: 6, ultimate: 8 }],
    [6, 8, { ultimate: 10 }],
    [6, 10, {}],
  ])('pet skill %i and Ultimate %i', (memoSkill, ultimate, want) => {
    const raise = nextRaise(['memoSkill', 'ultimate'], { memoSkill, ultimate });
    expect(Object.fromEntries(raise.map((r) => [r.skill, r.to]))).toEqual(want);
  });
});

describe('what the two guides agree on', () => {
  const speed = (id: string) => agree(BUILDS[id]).speed;

  it('uses the Speed both guides accept as a minimum', () => {
    expect(speed('cyrene')).toMatchObject({ min: 180 });
    expect(speed('aha')).toMatchObject({ min: 150 }); // 150+ and 160+
    expect(speed('castorice')).toMatchObject({ under: 95 });
    expect(speed('hyacine')).toMatchObject({ min: 200, inBattle: true });
  });

  it('uses one number when the other guide is silent', () => {
    expect(speed('kafka')).toMatchObject({ min: 154 });
    expect(speed('firefly')).toMatchObject({ min: 154 });
  });

  it("accepts each guide's own first choice of set", () => {
    // An older guide leaves out a set that did not exist yet.
    expect(agree(BUILDS.archer).relicSets).toContain(
      'As Navigator Isee Sees It',
    );
  });

  it('has no Speed target when a guide advises against one', () => {
    expect(speed('himeko-nova')).toBeUndefined();
    expect(speed('sunday')).toBeUndefined();
    expect(speed('gilgamesh')).toBeUndefined(); // both silent
  });

  it('accepts any main stat when one guide does', () => {
    expect(agree(BUILDS['silver-wolf-lv-999']).mainStats.rope).toBe('any');
  });
});

describe('next step for a team', () => {
  it('has nothing to say about a team you have nobody on', () => {
    expect(
      nextStep(lineup(TEAM, { characters: {}, gear: {} })),
    ).toBeUndefined();
  });

  it('skips missing characters and finished ones', () => {
    const account: Account = {
      characters: { castorice: DONE, hyacine: { level: 60, skills: {} } },
      gear: { castorice: GOOD },
    };
    expect(nextStep(lineup(TEAM, account))).toMatchObject({
      member: { characterKey: 'hyacine' },
      step: { kind: 'level' },
    });
  });

  it('leaves looking for better relics until everyone is done', () => {
    const account: Account = {
      characters: { castorice: DONE, hyacine: { level: 60, skills: {} } },
      gear: { castorice: { ...GOOD, stats: { ...STATS, HP: 1 } } },
    };
    expect(nextStep(lineup(TEAM, account))!.step.kind).toBe('level');
    delete account.characters.hyacine;
    expect(nextStep(lineup(TEAM, account))!.step.kind).toBe('stat');
  });

  it.each(TEAMS)('finishes $id by doing every step', (team) => {
    const account: Account = { characters: {}, gear: {} };
    for (const m of lineup(team, account)) {
      account.characters[m.characterKey] = {
        level: 1,
        ...NO_CONE,
        bonus: false,
        skills: Object.fromEntries(m.agreed.skills.map((k) => [k, 1])),
      };
      account.gear[m.build.id] = {
        relics: { set: false },
        ornaments: { set: false },
      };
    }
    for (let i = 0; i < 100; i++) {
      const { member, step } = nextStep(lineup(team, account))!;
      const text = Object.values(words(member, step)).flat().join(' ');
      expect(text).not.toMatch(/undefined|null|NaN|\[object/);
      if (step.kind === 'small') break;
      const after = applyStep(member, step);
      if (step.kind === 'ask' && step.what === 'stats')
        after.gear.stats = Object.fromEntries(
          goalsFor(member).map((g) => [g.stat, g.min ?? 100]),
        );
      // A wrong Speed, so the Speed step is walked through too.
      else if (step.kind === 'ask')
        after.gear.speed = member.agreed.speed?.min ? 1 : 200;
      account.characters[member.characterKey] = after.answers;
      account.gear[member.build.id] = after.gear;
    }
    const status = new Set<Status>();
    for (const m of lineup(team, account)) {
      expect(firstStep(m).kind).toBe('small');
      for (const part of [
        'level',
        'lightCone',
        'skills',
        'relics',
        'stats',
      ] as const)
        status.add(boxOf(m, part).status);
    }
    status.delete('ok'); // the one bought is not always the best
    status.delete('none'); // no Speed number, or no light cone to buy
    expect([...status]).toEqual(['done']);
  });
});

it('marks a list out of date from the day its season ends', () => {
  expect(isOutOfDate(MODES.moc, new Date(2027, 0, 24))).toBe(false);
  expect(isOutOfDate(MODES.moc, new Date(2027, 0, 25))).toBe(true);
});
