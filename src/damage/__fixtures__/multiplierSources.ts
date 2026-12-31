/**
 * Where each damage-profile hit comes from in `genshin-db`, one explicit
 * reference per hit. `multiplierSources.test.ts` derives multiplier, scaling and
 * kind from these and compares them with `profiles.ts`.
 *
 * A `knownMismatch` is a hit whose profile entry disagrees with the game. It
 * records the profile's current (wrong) fields; fixing `profiles.ts` makes the
 * test fail until the entry is removed here.
 */
import type { DamageHit, HitKind } from '../types';

export type TalentSlot = 'combat1' | 'combat2' | 'combat3';
export type ParamName = `param${number}`;

/** Parameters read from one `attributes.labels` line, named by its text. */
export interface Term {
  label: string;
  params: ParamName[];
}

export interface HitSource {
  slot: TalentSlot;
  /** Summed. */
  terms: Term[];
  /** Required when the label repeats (`×N`): 1 for a per-instance hit, else N. */
  times?: number;
  /** A "151% Normal Attack DMG" style factor applied to the terms. */
  enhancedBy?: { slot: TalentSlot; label: string; param: ParamName };
  /** The hit's DMG kind when the talent slot and label do not give it. */
  gameKind?: { kind: HitKind; reason: string };
  knownMismatch?: {
    profile: Partial<Pick<DamageHit, 'multiplier' | 'scaling' | 'kind'>>;
    evidence: string;
  };
}

/** For a number genshin-db cannot confirm (passive, constellation, ...). */
export type HitReference = HitSource | { unverifiable: string };

const from = (
  slot: TalentSlot,
  label: string,
  ...params: ParamName[]
): HitSource => ({ slot, terms: [{ label, params }] });

const CLORINDE_NORMAL = {
  kind: 'normal',
  reason:
    "Hunter's Vigil: Swift Hunt and Impale the Night DMG is considered Normal Attack DMG",
} as const;

const GANYU_CHARGED = {
  kind: 'charged',
  reason:
    'Liutian Archery: Frostflake Arrows are the level 2 Charged (Aimed) Shot',
} as const;

export const MULTIPLIER_SOURCES: Record<
  string,
  Record<string, HitReference>
> = {
  neuvillette: {
    'Charged Attack: Equitable Judgment (per tick)': from(
      'combat1',
      'Charged Attack: Equitable Judgment',
      'param5',
    ),
    Burst: from('combat3', 'Skill DMG', 'param1'),
    Skill: from('combat2', 'Skill DMG', 'param1'),
  },

  alhaitham: {
    'Mirror projection attack (ATK part)': from(
      'combat2',
      '1-Mirror Projection Attack DMG',
      'param4',
    ),
    'Mirror projection attack (EM part)': from(
      'combat2',
      '1-Mirror Projection Attack DMG',
      'param5',
    ),
    'Burst instance (ATK part)': from(
      'combat3',
      'Single-Instance DMG',
      'param1',
    ),
    'Burst instance (EM part)': from(
      'combat3',
      'Single-Instance DMG',
      'param2',
    ),
  },

  nahida: {
    'Tri-Karma Purification (ATK part)': from(
      'combat2',
      'Tri-Karma Purification DMG',
      'param3',
    ),
    'Tri-Karma Purification (EM part)': from(
      'combat2',
      'Tri-Karma Purification DMG',
      'param4',
    ),
    'Skill (hold)': from('combat2', 'Hold DMG', 'param2'),
  },

  furina: {
    'Mademoiselle Crabaletta': from(
      'combat2',
      'Mademoiselle Crabaletta DMG',
      'param5',
    ),
    'Surintendante Chevalmarin': from(
      'combat2',
      'Surintendante Chevalmarin DMG',
      'param4',
    ),
    'Gentilhomme Usher': from('combat2', 'Gentilhomme Usher DMG', 'param3'),
  },

  raiden_shogun: {
    'Musou no Hitotachi (burst initial)': from(
      'combat3',
      'Musou no Hitotachi Base DMG',
      'param1',
    ),
    'Musou Isshin attack string (5 hits combined)': {
      slot: 'combat3',
      terms: [
        { label: '1-Hit DMG', params: ['param5'] },
        { label: '2-Hit DMG', params: ['param6'] },
        { label: '3-Hit DMG', params: ['param7'] },
        { label: '4-Hit DMG', params: ['param8', 'param9'] },
        { label: '5-Hit DMG', params: ['param10'] },
      ],
    },
    'Eye of Stormy Judgment coordinated ATK': from(
      'combat2',
      'Coordinated ATK DMG',
      'param2',
    ),
  },

  yelan: {
    'Exquisite Throw (per proc)': {
      ...from('combat3', 'Exquisite Throw DMG', 'param2'),
      times: 3,
    },
    'Burst initial': from('combat3', 'Skill DMG', 'param1'),
    'Lingering Lifeline': from('combat2', 'Skill DMG', 'param1'),
  },

  xingqiu: {
    'Guhua Sword: Raincutter (rain sword)': from(
      'combat3',
      'Sword Rain DMG',
      'param1',
    ),
    'Guhua Sword: Fatal Rainscreen (1st hit)': from(
      'combat2',
      'Skill DMG',
      'param1',
    ),
    'Guhua Sword: Fatal Rainscreen (2nd hit)': from(
      'combat2',
      'Skill DMG',
      'param2',
    ),
  },

  xiangling: {
    'Pyronado (per spin)': from('combat3', 'Pyronado DMG', 'param4'),
    'Guoba flame': from('combat2', 'Flame DMG', 'param1'),
    'Burst swings (3 hits combined)': {
      slot: 'combat3',
      terms: [
        { label: '1-Hit Swing DMG', params: ['param1'] },
        { label: '2-Hit Swing DMG', params: ['param2'] },
        { label: '3-Hit Swing DMG', params: ['param3'] },
      ],
    },
  },

  navia: {
    'Rosula Shardshot': from('combat2', 'Rosula Shardshot Base DMG', 'param1'),
    'Surging Blade': from('combat2', 'Surging Blade DMG', 'param5'),
    Burst: from('combat3', 'Skill DMG', 'param1'),
    'Cannon fire support': from('combat3', 'Cannon Fire Support DMG', 'param2'),
  },

  xiao: {
    'High plunge': {
      ...from('combat1', 'Low/High Plunge DMG', 'param13'),
    },
    'Lemniscatic Wind Cycling': from('combat2', 'Skill DMG', 'param1'),
  },

  wanderer: {
    'Kuugo: Toufukai': {
      ...from('combat1', 'Charged Attack DMG', 'param5'),
      enhancedBy: {
        slot: 'combat2',
        label: 'Kuugo: Toufukai DMG',
        param: 'param3',
      },
    },
    'Kuugo: Fushoudan': {
      ...from('combat1', '1-Hit DMG', 'param1'),
      enhancedBy: {
        slot: 'combat2',
        label: 'Kuugo: Fushoudan DMG',
        param: 'param2',
      },
    },
    Burst: {
      ...from('combat3', 'Skill DMG', 'param1'),
      times: 5,
    },
  },

  clorinde: {
    'Impale the Night (lv3 pistol shot)': {
      ...from('combat2', 'Impale the Night DMG', 'param7'),
      times: 3,
      gameKind: CLORINDE_NORMAL,
    },
    'Swift Hunt': {
      // The stronger piercing shot, fired while Bond of Life is below 100%.
      ...from('combat2', 'Swift Hunt DMG', 'param2'),
      gameKind: CLORINDE_NORMAL,
    },
    Burst: {
      ...from('combat3', 'Skill DMG', 'param1'),
      times: 5,
    },
  },

  hu_tao: {
    'Charged Attack': from('combat1', 'Charged Attack', 'param8'),
    'Blood Blossom': from('combat2', 'Blood Blossom DMG', 'param3'),
    'Burst (low HP)': from('combat3', 'Low HP Skill DMG', 'param2'),
  },

  keqing: {
    'Charged Attack (2 hits combined)': from(
      'combat1',
      'Charged Attack DMG',
      'param7',
      'param8',
    ),
    'Burst consecutive slash': {
      ...from('combat3', 'Consecutive Slash DMG', 'param2'),
      times: 1,
    },
    'Burst last attack': from('combat3', 'Last Attack DMG', 'param3'),
    'Stellar Restoration (Thunderclap Slash)': {
      ...from('combat2', 'Thunderclap Slash DMG', 'param3'),
      times: 2,
    },
  },

  ganyu: {
    'Frostflake Arrow': {
      ...from('combat1', 'Frostflake Arrow DMG', 'param9'),
      gameKind: GANYU_CHARGED,
    },
    'Frostflake Arrow Bloom': {
      ...from('combat1', 'Frostflake Arrow Bloom DMG', 'param10'),
      gameKind: GANYU_CHARGED,
    },
    'Celestial Shower ice shard': from('combat3', 'Ice Shard DMG', 'param1'),
  },

  tartaglia: {
    'Melee 3-hit': {
      ...from('combat2', '3-Hit DMG', 'param4'),
      gameKind: {
        kind: 'normal',
        reason:
          'Foul Legacy: Raging Tide converts Normal Attacks into the melee strikes listed under the skill talent',
      },
    },
    'Riptide Slash': {
      ...from('combat2', 'Riptide Slash', 'param11'),
    },
    'Havoc: Obliteration (melee)': from(
      'combat3',
      'Skill DMG: Melee',
      'param1',
    ),
  },

  wriothesley: {
    'Enhanced Repelling Fist': {
      ...from('combat1', '1-Hit DMG', 'param1'),
      enhancedBy: {
        slot: 'combat2',
        label: 'Enhanced Repelling Fist DMG',
        param: 'param1',
      },
    },
    'Burst (per instance, 5 instances)': {
      ...from('combat3', 'Skill DMG', 'param1'),
      times: 1,
    },
    'Surging Blade': {
      ...from('combat3', 'Surging Blade DMG', 'param2'),
    },
  },

  kamisato_ayaka: {
    'Charged Attack (per slash)': {
      ...from('combat1', 'Charged Attack DMG', 'param8'),
      times: 1,
    },
    'Kamisato Art: Hyouka': from('combat2', 'Skill DMG', 'param1'),
    'Soumetsu cutting DMG': from('combat3', 'Cutting DMG', 'param1'),
    'Soumetsu bloom DMG': from('combat3', 'Bloom DMG', 'param2'),
  },
};
