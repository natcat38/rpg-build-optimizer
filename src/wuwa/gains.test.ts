import { describe, it, expect } from 'vitest';
import { TEAMS } from './data';
import { advise, nextEcho, type Advice } from './gains';
import { lineup, type Account } from './rank';
import { describe as describeStep, echoLines } from './words';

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

  const other = (id: string, a: Account) =>
    lineup(
      TEAMS.find((t) => t.id === id)!,
      a,
    );

  it("adds a character's own crit, and a set bonus only to who can use it", () => {
    const stats = { skills: {}, critRate: 50, critDmg: 200, energyRegen: 120 };
    const members = other('hiyuki', {
      characters: { hiyuki: stats, lucilla: stats },
      gear: { hiyuki: { set: true }, 'lucilla-chafe': { set: true } },
    });
    // Fine Snow gives 40 CRIT DMG and the set gives 25 CRIT Rate.
    expect(advise(members[0], members)).toMatchObject({ rate: 75, dmg: 240 });
    // Lucilla deals no Resonance Liberation damage, so gets no crit from it.
    expect(advise(members[1], members)).toMatchObject({ rate: 50, dmg: 200 });
  });

  it('explains a set that only fits this team, and names the one guide', () => {
    const [, denia] = other('qingxiao', {
      characters: { denia: { skills: {} } },
      gear: {},
    });
    const { action, hint, why } = describeStep(denia, { kind: 'set' });
    expect(action).toContain('Reel of Spliced Memories');
    expect(why).toMatch(/^Prydwen recommends this for Denia\./);
    expect(hint[0]).toContain('Chromatic Foam');
    expect(hint[1]).toBe(
      'Keep the old echoes too: the Aemeath Fusion Burst team needs a different set.',
    );
  });

  it('only asks for Energy Regen when the target is above the base 100%', () => {
    const stats = { skills: {}, critRate: 50, critDmg: 200 };
    const members = other('hiyuki', {
      characters: {
        hiyuki: { ...stats, energyRegen: 110 },
        lucilla: stats,
        suisui: stats,
      },
      gear: {},
    });
    const [hiyuki, lucilla, suisui] = members.map((m) => advise(m, members));
    expect(hiyuki).toMatchObject({ energyTarget: 120 });
    expect(lucilla).toMatchObject({ kind: 'damage', energyTarget: undefined });
    expect(suisui).toEqual({ kind: 'ask' });
  });

  it("counts Qiuyuan's crit buff, up to its cap", () => {
    const stats = { skills: {}, critDmg: 200, energyRegen: 120 };
    const sigrika = (critRate?: number) => {
      const members = other('sigrika', {
        characters: {
          sigrika: { ...stats, critRate: 50 },
          qiuyuan: { ...stats, critRate },
        },
        gear: {},
      });
      return advise(members[0], members);
    };
    expect(sigrika(60)).toMatchObject({ dmg: 220 });
    expect(sigrika(90)).toMatchObject({ dmg: 230 });
    expect(sigrika()).toMatchObject({ dmg: 200, buffUnknown: true });
  });

  it("counts Lily's Echo Skill crit for Sigrika only, up to its cap", () => {
    const stats = { skills: {}, critRate: 50, critDmg: 200 };
    const main = (team: string, key: string, energyRegen?: number) => {
      const members = other(team, {
        characters: {
          [key]: { ...stats, energyRegen: 120 },
          lily: { skills: {}, energyRegen },
        },
        gear: {},
      });
      return advise(members[0], members);
    };
    expect(main('sigrika', 'sigrika', 180)).toMatchObject({
      rate: 50,
      dmg: 200,
    });
    expect(main('sigrika', 'sigrika', 225)).toMatchObject({
      rate: 55,
      dmg: 210,
    });
    expect(main('sigrika', 'sigrika', 300)).toMatchObject({
      rate: 60,
      dmg: 220,
    });
    expect(main('sigrika', 'sigrika')).toMatchObject({ buffUnknown: true });
    expect(main('hsin-unison', 'hsin')).toMatchObject({
      rate: 50,
      dmg: 200,
      buffUnknown: false,
    });
  });

  it("counts Qiuyuan's own team buff once for Qiuyuan", () => {
    const members = other('sigrika', {
      characters: {
        qiuyuan: { skills: {}, critRate: 60, critDmg: 200, energyRegen: 130 },
      },
      gear: {},
    });
    expect(advise(members[1], members)).toMatchObject({ rate: 60, dmg: 220 });
  });

  it('does not swap one 4-cost for what the other should already have', () => {
    const [cartethyia] = other('cartethyia', {
      characters: {
        cartethyia: {
          skills: {},
          critRate: 20,
          critDmg: 250,
          energyRegen: 110,
        },
      },
      gear: { cartethyia: { cost4: 'CRIT DMG' } },
    });
    const a = advise(cartethyia, [cartethyia]);
    expect(a).toMatchObject({ kind: 'damage', main4: undefined });
  });

  it('suggests only main stats the guide lists', () => {
    const [jingran] = other('jingran', {
      characters: {
        jingran: { skills: {}, critRate: 20, critDmg: 250, energyRegen: 120 },
      },
      gear: { jingran: { cost4: 'CRIT DMG' } },
    });
    const a = advise(jingran, [jingran]) as Extract<Advice, { kind: 'damage' }>;
    expect(a.main4).toBeUndefined();
    expect(a.first).toContain('50,000 HP');
    expect(describeStep(jingran, { kind: 'mains' }).hint).toEqual([
      '4-cost echo: CRIT DMG or HP%',
      'Second 4-cost echo, and no 3-cost: CRIT DMG or HP%',
      'All three 1-cost echoes: HP%',
    ]);
  });

  it('gives the order but no percentage when the simulation disagrees', () => {
    const [aemeath, ...rest] = other('aemeath-rupture', {
      characters: {
        aemeath: {
          skills: {},
          weapon: 'Feather Edge',
          critRate: 60,
          critDmg: 270,
          energyRegen: 125,
        },
      },
      gear: { aemeath: { set: true, cost4: 'CRIT DMG' } },
    });
    const a = advise(aemeath, [aemeath, ...rest]) as Extract<
      Advice,
      { kind: 'damage' }
    >;
    expect(echoLines(a).slice(0, 2)).toEqual([
      'CRIT Rate substat: helps most.',
      'CRIT DMG substat: helps, but less.',
    ]);
    expect(echoLines(a).join(' ')).not.toContain('about');
    // Compared, but not from this 4-star.
    expect(a.weapons.every((w) => !w.checked)).toBe(true);
  });
});
