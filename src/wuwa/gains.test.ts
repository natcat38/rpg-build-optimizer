import { describe, it, expect } from 'vitest';
import { TEAMS } from './data';
import { advise, nextEcho, type Advice } from './gains';
import { lineup, type Account } from './rank';

/** Made-up stats for a well-built team. */
const account = (): Account => ({
  characters: {
    hsin: {
      skills: {},
      weapon: 'Augment',
      critRate: 60,
      critDmg: 270,
      energyRegen: 130,
    },
    suoming: {
      skills: {},
      weapon: 'Red Spring',
      critRate: 75,
      critDmg: 220,
      energyRegen: 120,
    },
    'the-shorekeeper': { skills: {}, energyRegen: 252 },
  },
  gear: {
    'hsin-unison': { set: true, cost4: 'CRIT DMG' },
    'suoming-unison': {
      set: true,
      wearing: 'Heart of Sworn Vigil',
      cost4: 'CRIT Rate',
    },
  },
});
const team = (a = account()) => lineup(TEAMS[0], a);
const damage = (i: number, a?: Account) => {
  const members = team(a);
  const advice = advise(members[i], members);
  expect(advice?.kind).toBe('damage');
  return advice as Extract<Advice, { kind: 'damage' }>;
};

describe('what the next upgrade is worth', () => {
  it('adds the set and The Shorekeeper to the crit on the stats page', () => {
    const hsin = damage(0);
    expect(hsin.rate).toBeCloseTo(60 + 15 + 12.5);
    expect(hsin.dmg).toBeCloseTo(270 + 25);
    // By hand: (1 + .959 x 1.95) / (1 + .875 x 1.95) = 1.0605
    expect(hsin.subs[0].stat).toBe('CRIT Rate');
    expect(hsin.subs[0].percent).toBeCloseTo(6.05, 1);
    expect(hsin.main4!.percent).toBeLessThan(0);
    expect(hsin.spareEnergy).toBeCloseTo(15);
  });

  it('calls more Crit Rate wasted once it passes 100% in a fight', () => {
    const suoming = damage(1);
    expect(suoming.rate).toBeGreaterThan(100);
    expect(suoming.subs.map((s) => s.stat)).toEqual(['CRIT DMG', 'CRIT Rate']);
    expect(suoming.subs[1].percent).toBe(0);
    expect(suoming.main4!.stat).toBe('CRIT DMG');
    // By hand: (1 + .805 x 1.89) / (1 + 1.45) = 1.029
    expect(suoming.main4!.percent).toBeCloseTo(2.92, 1);
    expect(suoming.spareEnergy).toBeUndefined();
  });

  it('compares weapons with the one equipped, nearest first', () => {
    const { weapons } = damage(0);
    const best = weapons[weapons.length - 1];
    expect(best.weapon).toBe('Blooming Jadehaven');
    expect(best.percent).toBeCloseTo((100 / 69.2 - 1) * 100);
    expect(weapons[0].weapon).toBe('Cosmic Ripples');
    const a = account();
    a.characters.hsin.weapon = 'other';
    expect(damage(0, a).weapons).toEqual([]);
  });

  it('judges the support by their Energy Regen only', () => {
    const members = team();
    expect(advise(members[2], members)).toEqual({
      kind: 'support',
      energy: 252,
      target: 250,
    });
  });

  it('asks instead of guessing', () => {
    const a = account();
    delete a.characters.hsin.critRate;
    a.gear['suoming-unison'] = { set: true };
    delete a.characters['the-shorekeeper'].energyRegen;
    const members = team(a);
    for (const m of members)
      expect(advise(m, members)).toEqual({ kind: 'ask' });
    expect(nextEcho(members)).toBeUndefined();
  });

  it('says so when a teammate buff is unknown, and ignores one not owned', () => {
    const a = account();
    delete a.characters['the-shorekeeper'].energyRegen;
    expect(damage(0, a).buffUnknown).toBe(true);
    delete a.characters['the-shorekeeper'];
    expect(damage(0, a)).toMatchObject({ buffUnknown: false, dmg: 270 });
  });

  it('sends the player to the main damage dealer first', () => {
    expect(nextEcho(team())).toMatchObject({
      member: { characterKey: 'hsin' },
      gain: { stat: 'CRIT Rate' },
    });
  });
});
