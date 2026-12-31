/**
 * Damage numbers that come from outside this repo, replayed by
 * `../reference.test.ts`. Never compute an `expected` here: copy it from the
 * cited source.
 *
 * The `in-game` cases are player readings that genshin-optimizer (MIT) kept as
 * character tests at commit 182806d. Upstream does not label them as readings;
 * that is inferred from the per-player attribution, the per-hit integers and
 * stat-screen totals. Talent multipliers come from the `data.ts` beside each
 * test. Enemy level comes from the test; RES not set there is the game's usual
 * 10%. Stats are the stat-screen total where the test records one, otherwise
 * the listed pieces written out as a sum.
 */
import type { StatVec } from '../../game/types';
import type { DamageHit, EnemyConfig } from '../types';

export interface ReferenceCase {
  id: string;
  evidence: 'in-game' | 'published-calculation' | 'other-engine';
  source: { url: string; note: string; gameVersion?: string };
  base: StatVec;
  totals: StatVec;
  hit: DamageHit;
  /** Second scaling stat of the same in-game number (ATK + HP); summed. */
  secondScaling?: DamageHit;
  enemy: EnemyConfig;
  charLevel: number;
  roll: 'non-crit' | 'crit' | 'average';
  expected: number;
  tolerance: number;
  /** Set when formula.ts does not reproduce the source; runs as `it.fails`. */
  disagreement?: string;
}

/** The sources print whole numbers. */
const ROUNDING = 1;

const goTest = (character: string) =>
  `https://github.com/frzyc/genshin-optimizer/blob/182806dfe45322e36c4a54e820841522780f50e3/src/Data/Characters/${character}/data.test.ts`;

function hit(
  kind: DamageHit['kind'],
  multiplier: number,
  extra: Partial<DamageHit> = {},
): DamageHit {
  return {
    name: kind,
    kind,
    scaling: 'atk',
    multiplier,
    bonus: 'elemental',
    reaction: 'none',
    weight: 1,
    ...extra,
  };
}

const klee = {
  evidence: 'in-game',
  source: {
    url: goTest('Klee'),
    note: 'Klee lv71, talents 6, stat-screen ATK 1186 / EM 319.',
  },
  base: { atk: 254 + 421 },
  totals: {
    atk: 1186,
    em: 319,
    crit_rate: 10.3,
    crit_dmg: 55.6,
    elemental_dmg: 21.6,
  },
  enemy: { level: 82, res: 0.1 },
  charLevel: 71,
  tolerance: ROUNDING,
} as const;

const mona = {
  evidence: 'in-game',
  source: {
    url: goTest('Mona'),
    note: 'Mona lv77, talents 6/7/6, stat-screen ATK 668+469 / EM 105.',
  },
  base: { atk: 247 + 421 },
  totals: {
    atk: 668 + 469,
    em: 105,
    crit_rate: 26.4,
    crit_dmg: 107.7,
    elemental_dmg: 79.2,
  },
  enemy: { level: 76, res: 0.1 },
  charLevel: 77,
  tolerance: ROUNDING,
} as const;

const albedoLolicon = {
  evidence: 'in-game',
  source: {
    url: goTest('Albedo'),
    note: 'Albedo lv80, skill 8, reading set by The_Lolicon#4257. DEF-scaling blossom.',
  },
  base: { def: 773 },
  totals: {
    def: 773 + 37 + 44,
    def_pct: 12.4 + 24.1 + 58.3 + 10.9,
    crit_rate: 79.2,
    crit_dmg: 50 + 42.7 + 21 + 14.8 + 33.4 + 18.7,
    elemental_dmg: 21.6 + 46.6 + 15,
  },
  hit: hit('skill', 213.76, { scaling: 'def' }),
  enemy: { level: 85, res: 0.1 },
  charLevel: 80,
  tolerance: ROUNDING,
} as const;

// Zhongli's A4 adds a share of max HP to each hit, hence `secondScaling`.
const zhongliBare = {
  evidence: 'in-game',
  source: {
    url: goTest('Zhongli'),
    note: 'Zhongli lv90, talents 6/7/8, no artifacts, against a lv93 enemy. Jade shield is -20% RES.',
  },
  base: { atk: 251 + 23, hp: 14695 },
  totals: {
    atk: 251 + 23,
    hp: 14695,
    crit_rate: 5,
    crit_dmg: 50,
    elemental_dmg: 28.8,
  },
  charLevel: 90,
  tolerance: ROUNDING,
} as const;

const zhongliGeared = {
  ...zhongliBare,
  source: {
    url: goTest('Zhongli'),
    note: 'Zhongli lv90 with the five listed artifacts, against a lv93 enemy.',
  },
  totals: {
    atk: 251 + 23 + 311 + 31,
    atk_pct: 46.6 + 4.7 + 12.8,
    hp: 14695 + 4780 + 538 + 209,
    hp_pct: 8.2 + 46.6 + 9.3,
    crit_rate: 52,
    crit_dmg: 106.7,
    elemental_dmg: 28.8,
  },
} as const;

const qiqi = {
  evidence: 'in-game',
  source: {
    url: goTest('Qiqi'),
    note: 'Qiqi lv70 (Camelva#7085), talents 1/5/6, stat-screen ATK 1407, physical goblet.',
  },
  base: { atk: 233 + 347 },
  totals: {
    atk: 1407,
    crit_rate: 29.5,
    crit_dmg: 71,
    physical_dmg: 58.3,
  },
  charLevel: 70,
  tolerance: ROUNDING,
} as const;

const chongyun40 = {
  evidence: 'in-game',
  source: {
    url: goTest('Chongyun'),
    note: 'Chongyun lv40 (sohum#5921), talents 1, against a lv85 Ruin Guard.',
  },
  base: { atk: 93 + 238 },
  totals: {
    atk: 93 + 238 + 27 + 258 + 33 + 37,
    crit_rate: 58.9,
    crit_dmg: 50 + 10.9 + 25.6 + 14.8,
    elemental_dmg: 46.6 + 15,
  },
  hit: hit('burst', 142.4),
  enemy: { level: 85, res: 0.1 },
  charLevel: 40,
  tolerance: ROUNDING,
} as const;

export const REFERENCE_CASES: ReferenceCase[] = [
  {
    ...klee,
    id: 'klee-normal-non-crit',
    hit: hit('normal', 101.02),
    roll: 'non-crit',
    expected: 635,
  },
  {
    ...klee,
    id: 'klee-normal-crit',
    hit: hit('normal', 101.02),
    roll: 'crit',
    expected: 988,
  },
  {
    ...klee,
    id: 'klee-charged-vaporize',
    hit: hit('charged', 220.3, { reaction: 'vaporize-1.5x' }),
    roll: 'non-crit',
    expected: 3149,
  },
  {
    ...klee,
    id: 'klee-charged-melt',
    hit: hit('charged', 220.3, { reaction: 'melt-2x' }),
    roll: 'non-crit',
    expected: 4199,
  },
  {
    ...mona,
    id: 'mona-normal-vaporize',
    hit: hit('normal', 52.64, { reaction: 'vaporize-2x' }),
    roll: 'non-crit',
    expected: 1155,
  },
  {
    ...mona,
    id: 'mona-charged-vaporize-crit',
    hit: hit('charged', 209.61, { reaction: 'vaporize-2x' }),
    roll: 'crit',
    expected: 9552,
    disagreement:
      'Computes 6.9 high (0.07%). Likely one-decimal stat inputs; unproven.',
  },
  {
    ...albedoLolicon,
    id: 'albedo-def-blossom-non-crit',
    roll: 'non-crit',
    expected: 2904,
  },
  {
    ...albedoLolicon,
    id: 'albedo-def-blossom-crit',
    roll: 'crit',
    expected: 8147,
    disagreement:
      'Computes 2.9 high (0.04%). Likely one-decimal stat inputs; unproven.',
  },
  {
    ...zhongliBare,
    id: 'zhongli-hp-stele',
    hit: hit('skill', 24),
    secondScaling: hit('skill', 1.9, { scaling: 'hp' }),
    enemy: { level: 93, res: 0.1 },
    roll: 'non-crit',
    expected: 198,
  },
  {
    ...zhongliBare,
    id: 'zhongli-hp-hold-negative-res',
    hit: hit('skill', 120),
    secondScaling: hit('skill', 1.9, { scaling: 'hp' }),
    enemy: { level: 93, res: -0.1 },
    roll: 'non-crit',
    expected: 408,
  },
  {
    ...zhongliBare,
    id: 'zhongli-physical-charged-negative-res-crit',
    hit: hit('charged', 161.38, { bonus: 'physical' }),
    secondScaling: hit('charged', 1.39, { scaling: 'hp', bonus: 'physical' }),
    enemy: { level: 93, res: -0.1 },
    roll: 'crit',
    expected: 505,
  },
  {
    ...zhongliGeared,
    id: 'zhongli-hp-pct-hold-crit',
    hit: hit('skill', 120),
    secondScaling: hit('skill', 1.9, { scaling: 'hp' }),
    enemy: { level: 93, res: 0.1 },
    roll: 'crit',
    expected: 1799,
  },
  {
    ...zhongliBare,
    id: 'zhongli-burst',
    totals: { ...zhongliBare.totals, elemental_dmg: 28.8 + 20 },
    hit: hit('burst', 769.64),
    secondScaling: hit('burst', 33, { scaling: 'hp' }),
    enemy: { level: 93, res: 0.1 },
    roll: 'non-crit',
    expected: 4670,
    disagreement:
      'Computes 47 low (1.0%), and 2.6% low on the geared burst. Cause unknown; the other Zhongli skill readings match.',
  },
  {
    ...qiqi,
    id: 'qiqi-physical-normal5-crit',
    hit: hit('normal', 63.04, { bonus: 'physical' }),
    enemy: { level: 92, res: 0.7 },
    roll: 'crit',
    expected: 338,
  },
  {
    ...qiqi,
    id: 'qiqi-burst',
    hit: hit('burst', 398.72),
    enemy: { level: 92, res: 0.1 },
    roll: 'non-crit',
    expected: 2371,
  },
  { ...chongyun40, id: 'chongyun-burst', roll: 'non-crit', expected: 612 },
  { ...chongyun40, id: 'chongyun-burst-crit', roll: 'crit', expected: 1232 },
  {
    id: 'chongyun60-skill',
    evidence: 'in-game',
    source: {
      url: goTest('Chongyun'),
      note: 'Chongyun lv60 (Derpy#2132), skill 9, against a lv85 Ruin Guard.',
    },
    base: { atk: 157 + 347 },
    totals: {
      atk: 157 + 347 + 18 + 152 + 11 + 29,
      atk_pct: 12 + 4.1 + 6.3,
      elemental_dmg: 34.8,
    },
    hit: hit('skill', 292.47),
    enemy: { level: 85, res: 0.1 },
    charLevel: 60,
    roll: 'non-crit',
    expected: 1358,
    tolerance: ROUNDING,
    disagreement:
      'Computes 2.7 high (0.2%), like every reading of this build. No stat-screen ATK to check the inputs.',
  },
  {
    id: 'xiao-skill-res-minus-20',
    evidence: 'published-calculation',
    source: {
      url: 'https://github.com/KQM-git/TCL/blob/e66d4816a765b5bfb1bdfee65ba7b21e38d2bf8f/docs/evidence/characters/anemo/faruzan.md',
      note: 'KQM TCL (jamberry#7142, last tested 2023-02-13), "Xiao E expected damage without Faruzan". Its 1.1 RES factor is -20% RES.',
    },
    base: {},
    totals: { atk: 1205, crit_dmg: 122.3, elemental_dmg: 46.6 + 28.8 },
    hit: hit('skill', 430),
    enemy: { level: 85, res: -0.2 },
    charLevel: 90,
    roll: 'crit',
    expected: 11260,
    tolerance: ROUNDING,
  },
];

const GCSIM =
  'https://github.com/genshinsim/gcsim/blob/f5fcd806d62a716db6ea22f5fe4c5b8bdfa7e451';

/** gcsim's datamined player level curve, at the levels formula.ts tabulates. */
export const LEVEL_MULTIPLIER_REFERENCE = {
  url: `${GCSIM}/pkg/core/combat/reaction.dm.go`,
  values: [
    [1, 17.165606],
    [20, 80.58478],
    [40, 207.38205],
    [50, 323.6016],
    [60, 492.8849],
    [70, 765.64026],
    [80, 1077.4437],
    [90, 1446.8535],
  ],
} as const;

/** gcsim's catalyze coefficients. */
export const CATALYZE_REFERENCE = {
  url: `${GCSIM}/pkg/reactable/catalyze.go`,
  coefficients: [
    ['aggravate', 1.15],
    ['spread', 1.25],
  ],
} as const;

/** Parts of formula.ts that no outside number here exercises. */
export const UNCOVERED: { factor: string; missing: string }[] = [
  {
    factor: 'RES >= 75% (the 1 / (4r + 1) branch)',
    missing: 'A damage number against an enemy with at least 75% RES.',
  },
  {
    factor: 'EM as the scaling stat',
    missing: 'A damage number for an EM-scaling hit, with its EM and bonuses.',
  },
  {
    factor: 'Aggravate and spread damage with EM',
    missing:
      'A dendro or electro hit with full stats. Only the coefficient and level multiplier are checked, at 0 EM.',
  },
  {
    factor: 'melt-1.5x (cryo on pyro)',
    missing:
      'A reading with readable stats. genshin-optimizer has Kaeya, Diona and Rosaria readings whose artifacts sit in packed share URLs.',
  },
  {
    factor: 'Average (expected) crit and the crit-rate clamp',
    missing:
      'A published average damage number at partial crit rate. The game only shows crit or non-crit.',
  },
];
