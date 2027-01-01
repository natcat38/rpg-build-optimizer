/**
 * Compares our estimates with Phrololab (https://phrololab.com), which plays
 * each team's whole rotation. Numbers read from its team pages on 2027-01-01,
 * at its own example stats. Method: docs/research/wuwa-guide-check.md.
 */
import { describe, expect, it } from 'vitest';
import { CRIT_CHECKED, WEAPONS_CHECKED } from './checked';
import { BUILDS } from './data';
import { advise } from './gains';
import { lineup, type Account } from './rank';
import type { Team } from './types';

/** Largest gap we accept, in percentage points. Set before comparing. */
const CRIT_LIMIT = 1;
const WEAPON_LIMIT = 5;
/** The substats Phrololab takes off to measure them. */
const ROLL = { rate: 7.5, dmg: 15 };

type Row = [
  build: string,
  critRate: number,
  critDmg: number,
  set: string,
  /** Team damage lost without one substat, in percent. */
  rateLoss: number,
  dmgLoss: number,
  /** The character's share of team damage, in percent. */
  share: number,
  /** The character's own damage with each 5-star weapon. */
  weapons: string,
];

const TEAMS: [support: string, energy: number, rows: Row[]][] = [
  [
    'the-shorekeeper',
    297,
    [
      [
        'hsin-unison',
        74.8,
        269,
        'Heart of Sworn Vigil',
        2.676,
        3.958,
        77,
        'Blooming Jadehaven 159.7,Cosmic Ripples 100,Stringmaster 110.7,Lethean Elegy 125.4,Freeze Frame 110.6',
      ],
      [
        'suoming-unison',
        74.8,
        269,
        'Moonlit Clouds',
        1.047,
        0.969,
        19,
        'Unspoken Rue 127.7,Emerald of Genesis 100,Red Spring 114.2',
      ],
    ],
  ],
  [
    'suisui',
    260,
    [
      [
        'hiyuki',
        74.8,
        269,
        'Wishes of Quiet Snowfall',
        2.65,
        2.528,
        78,
        'Frostburn 121.8,Emerald of Genesis 100',
      ],
      [
        'lucilla-chafe',
        74.8,
        269,
        'Wishes of Quiet Snowfall',
        0.72,
        0.638,
        14,
        'Freeze Frame 126.3,Cosmic Ripples 100,Stringmaster 114',
      ],
    ],
  ],
  [
    'mornye',
    240,
    [
      [
        'qingxiao',
        100.5,
        241,
        "Heart of Evil's Purge",
        3.442,
        4.117,
        76,
        'Glint of Clouds 130.1,Emerald of Genesis 100,Red Spring 105.3',
      ],
      [
        'denia-strain',
        100.5,
        241,
        'Reel of Spliced Memories',
        0.593,
        0.809,
        13,
        'Forged Dwarf Star 134.3,Cosmic Ripples 100,Stringmaster 119.3',
      ],
    ],
  ],
  [
    '',
    0,
    [
      [
        'sigrika',
        72.5,
        273.6,
        'Sound of True Name',
        3.996,
        3.548,
        74,
        'Solsworn Ciphers 122,Pulsation Bracer 100,Abyss Surges 92.5',
      ],
      [
        'qiuyuan-support',
        96.8,
        225,
        'Moonlit Clouds',
        0.435,
        0.549,
        9,
        'Emerald Sentence 119.8,Emerald of Genesis 100',
      ],
      [
        'ciaccona',
        100.5,
        241,
        'Gusts of Welkin',
        0.466,
        0.612,
        13,
        'Woodland Aria 121.2,Phasic Homogenizer 100,Static Mist 97.9',
      ],
    ],
  ],
  [
    'suisui',
    260,
    [
      [
        'yangyang-xuanling',
        74.8,
        269,
        'Song of Feathered Trace',
        4.624,
        3.238,
        81,
        'Azure Oath 126.1,Emerald of Genesis 100,Emerald Sentence 105.1',
      ],
      [
        'chisa-second-slot',
        86.5,
        269,
        'Moonlit Clouds',
        0.667,
        0.683,
        12,
        'Kumokiri 123.2,Lustrous Razor 98.3,Radiance Cleaver 100,Wildfire Mark 106.9',
      ],
    ],
  ],
  [
    'the-shorekeeper',
    250,
    [
      [
        'jingran',
        50.5,
        313,
        'Lamp of Nether Road',
        4.446,
        3.035,
        75,
        'Thousandfold Deliverance 137,Radiance Cleaver 100,Thunderflare Dominion 117.2,Lustrous Razor 92,Verdant Summit 112.2',
      ],
      [
        'iuno-hybrid',
        79,
        269,
        'Crown of Valor',
        1.074,
        1.052,
        20,
        "Moongazer's Sigil 131.8,Pulsation Bracer 100,Abyss Surges 96.7,Verity's Handle 119.9",
      ],
    ],
  ],
  [
    '',
    0,
    [
      [
        'phrolova',
        74.8,
        269,
        'Dream of the Lost',
        1.879,
        1.583,
        34,
        'Lethean Elegy 143.4,Cosmic Ripples 100,Stringmaster 113.2',
      ],
      [
        'lucilla-echo',
        96.8,
        225,
        'Moonlit Clouds',
        0.339,
        0.443,
        7,
        'Freeze Frame 130.9,Cosmic Ripples 100,Stringmaster 116.7,Lethean Elegy 132.9',
      ],
    ],
  ],
  [
    '',
    0,
    [
      [
        'aemeath',
        74.8,
        269,
        'Trailblazing Star',
        2.336,
        1.933,
        63,
        'Everbright Polestar 118.1,Emerald of Genesis 100',
      ],
      [
        'denia-burst',
        78.5,
        285,
        'Chromatic Foam',
        0.944,
        0.801,
        22,
        'Forged Dwarf Star 121.9,Cosmic Ripples 100,Stringmaster 111.4',
      ],
      [
        'chisa-third-slot',
        86.5,
        269,
        'Rejuvenating Glow',
        0.51,
        0.522,
        9,
        'Kumokiri 121.8,Lustrous Razor 98.1,Radiance Cleaver 100,Wildfire Mark 108.8',
      ],
    ],
  ],
  [
    'suisui',
    260,
    [
      [
        'hsin-flare',
        74.8,
        269,
        'Heart of Sworn Vigil',
        3.477,
        3.695,
        81,
        'Blooming Jadehaven 148.6,Cosmic Ripples 100,Stringmaster 116,Lethean Elegy 120.6,Freeze Frame 110.5',
      ],
      [
        'rover-electro',
        67.3,
        269,
        'Flash of Electric Reflection',
        0.776,
        0.618,
        13,
        'Emerald of Genesis 100,Blazing Brilliance 106.1,Red Spring 95.8',
      ],
    ],
  ],
  [
    'mornye',
    240,
    [
      [
        'aemeath',
        74.8,
        269,
        'Trailblazing Star',
        3.129,
        2.397,
        70,
        'Everbright Polestar 120.6,Emerald of Genesis 100',
      ],
      [
        'anna-rupture',
        89.3,
        225,
        'Pact of Neonlight Leap',
        0.556,
        0.686,
        19,
        "Nightmare's Desire 111.5,Cosmic Ripples 100,Whispers of Sirens 102.1,Stringmaster 103.5",
      ],
    ],
  ],
  [
    'mornye',
    240,
    [
      [
        'aemeath',
        74.8,
        269,
        'Trailblazing Star',
        3.021,
        2.313,
        68,
        'Everbright Polestar 121,Emerald of Genesis 100',
      ],
      [
        'lynae',
        89.3,
        225,
        'Pact of Neonlight Leap',
        0.646,
        0.804,
        20,
        'Spectrum Blaster 108.4,Phasic Homogenizer 100,Static Mist 98.7',
      ],
    ],
  ],
  [
    'mornye',
    240,
    [
      [
        'luuk-herssen',
        74.8,
        269,
        'Rite of Gilded Revelation',
        4.307,
        3.435,
        73,
        "Daybreaker's Spine 114,Pulsation Bracer 100,Abyss Surges 86.1",
      ],
      [
        'denia-strain',
        100.5,
        241,
        'Reel of Spliced Memories',
        0.664,
        0.906,
        15,
        'Forged Dwarf Star 135.2,Cosmic Ripples 100,Stringmaster 119.7',
      ],
    ],
  ],
  [
    'mornye',
    240,
    [
      [
        'suoming-dps',
        74.8,
        269,
        'Heart of Sworn Vigil',
        4.64,
        3.035,
        78,
        'Unspoken Rue 123.8,Emerald of Genesis 100,Red Spring 118.2',
      ],
      [
        'anna-concord',
        74.8,
        269,
        'Thorns of Ambition',
        0.595,
        0.471,
        14,
        "Nightmare's Desire 118.7,Cosmic Ripples 100,Whispers of Sirens 107.1,Stringmaster 108.4",
      ],
    ],
  ],
  [
    'mornye',
    240,
    [
      [
        'suoming-dps',
        74.8,
        269,
        'Heart of Sworn Vigil',
        4.143,
        2.747,
        69,
        'Unspoken Rue 123.7,Emerald of Genesis 100,Red Spring 118',
      ],
      [
        'lynae',
        74.8,
        269,
        'Pact of Neonlight Leap',
        0.748,
        0.597,
        19,
        'Spectrum Blaster 108.4,Phasic Homogenizer 100,Static Mist 95.9',
      ],
    ],
  ],
];

const average = (rate: number, dmg: number) =>
  1 + (Math.min(rate, 100) / 100) * (dmg / 100 - 1);

const results = TEAMS.flatMap(([support, energy, rows]) => {
  const ids = [...rows.map((r) => r[0]), ...(support ? [support] : [])];
  const account: Account = { characters: {}, gear: {} };
  for (const [id, critRate, critDmg, set] of rows) {
    account.characters[BUILDS[id].characterKey] = {
      skills: {},
      critRate,
      critDmg,
      energyRegen: 300,
    };
    account.gear[id] = {
      set: BUILDS[id].guides[0].sets.includes(set),
      wearing: set,
    };
  }
  if (support)
    account.characters[support] = { skills: {}, energyRegen: energy };
  const members = lineup(
    {
      slots: ids.map((buildId) => [
        { characterKey: BUILDS[buildId].characterKey, buildId },
      ]),
    } as Team,
    account,
  );
  return rows.map(([id, , , , rateLoss, dmgLoss, share, weapons], i) => {
    const a = advise(members[i], members);
    if (a?.kind !== 'damage') throw new Error(`no estimate for ${id}`);
    const lost = (rate: number, dmg: number) =>
      (1 - average(a.rate - rate, a.dmg - dmg) / average(a.rate, a.dmg)) * 100;
    const ours = [lost(ROLL.rate, 0), lost(0, ROLL.dmg)];
    const theirs = [(rateLoss / share) * 100, (dmgLoss / share) * 100];
    const sameWinner =
      ours[0] > ours[1] === theirs[0] > theirs[1] ||
      Math.abs(theirs[0] - theirs[1]) < CRIT_LIMIT;
    const scores = BUILDS[id].numbers!.weaponScores!;
    const list = weapons.split(',').map((w) => {
      const at = w.lastIndexOf(' ');
      return { name: w.slice(0, at), score: Number(w.slice(at + 1)) };
    });
    const gain = (from: number, to: number) => (to / from - 1) * 100;
    return {
      id,
      sameWinner,
      crit:
        sameWinner &&
        ours.every((o, k) => Math.abs(o - theirs[k]) <= CRIT_LIMIT),
      names: list.map((w) => w.name),
      weapons: list.every((x) =>
        list.every(
          (y) =>
            scores[y.name] <= scores[x.name] ||
            Math.abs(
              gain(scores[x.name], scores[y.name]) - gain(x.score, y.score),
            ) <= WEAPON_LIMIT,
        ),
      ),
    };
  });
});
/** Builds that pass in every team they were compared in. */
const passing = (key: 'crit' | 'weapons') =>
  [...new Set(results.map((r) => r.id))]
    .filter((id) => results.every((r) => r.id !== id || r[key]))
    .sort();

describe('estimates against a simulation', () => {
  it('names the same best crit substat for every build', () => {
    expect(results.filter((r) => !r.sameWinner).map((r) => r.id)).toEqual([]);
  });

  it('shows a crit percentage only for builds that agree', () => {
    expect([...CRIT_CHECKED].sort()).toEqual(passing('crit'));
  });

  it('shows a weapon percentage only for builds that agree', () => {
    expect(Object.keys(WEAPONS_CHECKED).sort()).toEqual(passing('weapons'));
    for (const { id, names } of results)
      if (WEAPONS_CHECKED[id])
        expect(names).toEqual(expect.arrayContaining(WEAPONS_CHECKED[id]));
  });
});
