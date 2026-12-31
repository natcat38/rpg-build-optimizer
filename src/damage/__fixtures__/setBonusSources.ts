/**
 * Where every number in `FOUR_PIECE_BONUSES` comes from: the words it is read
 * out of in the game's own set text (genshin-db), and the arithmetic that turns
 * them into the curated value. `setBonusSources.test.ts` runs each row.
 */
import type { StatKey } from '../../game/types';
import type { HitKind } from '../types';

export type BonusField =
  | `sheet.${StatKey}`
  | `hitDmg.${HitKind}`
  | 'burstDmgFromEr.pctOfEr'
  | 'burstDmgFromEr.cap';

export type Claim = {
  field: BonusField;
  /** Matched against the 4pc text. The capture groups are the numbers read. */
  pattern: RegExp;
  /** Match against "2pc\n4pc" instead, for a 4pc that scales its own 2pc. */
  with2pc?: true;
  /** The text's name for the stat or hit kind; must sit inside the match. */
  wording: string;
  /** The captured numbers, in order, to the curated value. */
  derive: (...n: number[]) => number;
  /** The stack or ally count the entry's `uptime` prose has to state. */
  uptime?: (...n: number[]) => string;
} & (
  | { status: 'verified' }
  /** The text cannot confirm the value; `derive` records the assumption. */
  | { status: 'unverifiable'; reason: string }
  /** `derive` gives what the text says; `curated` is the wrong shipped value. */
  | { status: 'mismatch'; curated: number; reason: string }
);

/** The game's phrases that may stand for each field. */
export const FIELD_WORDING: Partial<Record<BonusField, RegExp>> = {
  'sheet.atk_pct': /^ATK$/,
  'sheet.def_pct': /^DEF$/,
  'sheet.crit_rate': /^CRIT Rate$/,
  'sheet.em': /^Elemental Mastery$/,
  'sheet.physical_dmg': /^Physical DMG$/,
  // The model has no all-damage stat, so an unrestricted "DMG" bonus is
  // carried as `elemental_dmg` (physical hits are under-counted).
  'sheet.elemental_dmg':
    /^((Pyro|Hydro|Geo) DMG Bonus|DMG dealt|increased DMG)$/,
  'hitDmg.normal': /^Normal$/,
  'hitDmg.charged': /^Charged$/,
  'hitDmg.plunge': /^Plunging$/,
  'hitDmg.skill': /^Elemental Skill DMG$/,
  'burstDmgFromEr.pctOfEr': /^Elemental Burst DMG$/,
  'burstDmgFromEr.cap': /^Elemental Burst DMG$/,
};

const verified = 'verified' as const;

export const SET_BONUS_CLAIMS: Record<string, Claim[]> = {
  CrimsonWitchOfFlames: [
    {
      status: verified,
      field: 'sheet.elemental_dmg',
      with2pc: true,
      pattern:
        /^Pyro DMG Bonus \+(\d+)%[\s\S]*increases the 2-Piece Set Bonus by (\d+)% of its starting value for 10s\. Max (\d+) stacks/,
      wording: 'Pyro DMG Bonus',
      derive: (twoPc, perStack, stacks) => ((twoPc * perStack) / 100) * stacks,
      uptime: (_twoPc, _perStack, stacks) => `${stacks} stacks`,
    },
  ],
  NoblesseOblige: [
    {
      status: verified,
      field: 'sheet.atk_pct',
      pattern: /all party members' ATK by (\d+)%/,
      wording: 'ATK',
      derive: (pct) => pct,
    },
  ],
  MarechausseeHunter: [
    {
      status: verified,
      field: 'sheet.crit_rate',
      pattern:
        /CRIT Rate will be increased by (\d+)% for 5s\. Max (\d+) stacks/,
      wording: 'CRIT Rate',
      derive: (perStack, stacks) => perStack * stacks,
      uptime: (_perStack, stacks) => `${stacks} stacks`,
    },
  ],
  HuskOfOpulentDreams: [
    {
      status: verified,
      field: 'sheet.def_pct',
      pattern:
        /Curiosity can stack up to (\d+) times, each providing (\d+)% DEF/,
      wording: 'DEF',
      derive: (stacks, perStack) => stacks * perStack,
      uptime: (stacks) => `${stacks} Curiosity stacks`,
    },
    {
      status: verified,
      field: 'sheet.elemental_dmg',
      pattern:
        /Curiosity can stack up to (\d+) times, each providing \d+% DEF and a (\d+)% Geo DMG Bonus/,
      wording: 'Geo DMG Bonus',
      derive: (stacks, perStack) => stacks * perStack,
    },
  ],
  BlizzardStrayer: [
    {
      status: verified,
      field: 'sheet.crit_rate',
      pattern:
        /their CRIT Rate is increased by (\d+)%\. If the opponent is Frozen, CRIT Rate is increased by an additional (\d+)%/,
      wording: 'CRIT Rate',
      derive: (affected, frozen) => affected + frozen,
    },
  ],
  NymphsDream: [
    {
      status: verified,
      field: 'sheet.atk_pct',
      pattern:
        /1, 2, or (\d+) or more Mirrored Nymph stacks, ATK will be increased by \d+%\/\d+%\/(\d+)%/,
      wording: 'ATK',
      derive: (_stacks, topTier) => topTier,
      uptime: (stacks) => `${stacks}+ Mirrored Nymph stacks`,
    },
    {
      status: verified,
      field: 'sheet.elemental_dmg',
      pattern: /Hydro DMG Bonus will be increased by \d+%\/\d+%\/(\d+)%/,
      wording: 'Hydro DMG Bonus',
      derive: (topTier) => topTier,
    },
  ],
  VermillionHereafter: [
    {
      status: verified,
      field: 'sheet.atk_pct',
      pattern:
        /increasing their ATK by (\d+)% for 16s\. When the character's HP decreases, their ATK will further increase by (\d+)%\. This further increase can occur this way a maximum of (\d+) times/,
      wording: 'ATK',
      derive: (nascent, perStack, stacks) => nascent + perStack * stacks,
      uptime: (_nascent, _perStack, stacks) => `${stacks} HP-loss stacks`,
    },
  ],
  FragmentOfHarmonicWhimsy: [
    {
      status: verified,
      field: 'sheet.elemental_dmg',
      pattern: /deals (\d+)% increased DMG for 6s\. Max (\d+) stacks/,
      wording: 'increased DMG',
      derive: (perStack, stacks) => perStack * stacks,
      uptime: (_perStack, stacks) => `${stacks} stacks`,
    },
  ],
  UnfinishedReverie: [
    {
      status: verified,
      field: 'sheet.elemental_dmg',
      pattern: /DMG dealt increased by \d+%[\s\S]*until it reaches (\d+)%\./,
      wording: 'DMG dealt',
      derive: (cap) => cap,
    },
  ],
  ObsidianCodex: [
    {
      status: verified,
      field: 'sheet.crit_rate',
      pattern: /CRIT Rate increases by (\d+)%/,
      wording: 'CRIT Rate',
      derive: (pct) => pct,
    },
  ],
  TenacityOfTheMillelith: [
    {
      status: verified,
      field: 'sheet.atk_pct',
      pattern: /ATK of all nearby party members is increased by (\d+)%/,
      wording: 'ATK',
      derive: (pct) => pct,
    },
  ],
  GildedDreams: [
    {
      status: 'unverifiable',
      reason:
        'The text gives EM per ally of a different element and a cap of 3; the count of 2 is a team-composition assumption, not max stacks.',
      field: 'sheet.em',
      pattern:
        /Elemental Mastery is increased by (\d+) for every party member with a different Elemental Type\. Each of the aforementioned buffs will count up to (\d+) characters/,
      wording: 'Elemental Mastery',
      derive: (perAlly, cap) => perAlly * Math.min(2, cap),
      uptime: () => '2 party members',
    },
  ],
  PaleFlame: [
    {
      status: verified,
      field: 'sheet.atk_pct',
      pattern:
        /ATK is increased by (\d+)% for 7s\. This effect stacks up to (\d+) times/,
      wording: 'ATK',
      derive: (perStack, stacks) => perStack * stacks,
      uptime: (_perStack, stacks) => `${stacks} stacks`,
    },
    {
      // The extra from the 4pc only; the 2pc itself is scored by the snapshot.
      status: verified,
      field: 'sheet.physical_dmg',
      with2pc: true,
      pattern:
        /^Physical DMG is increased by (\d+)%[\s\S]*the 2-set effect is increased by (\d+)%/,
      wording: 'Physical DMG',
      derive: (twoPc, boost) => (twoPc * boost) / 100,
    },
  ],
  NighttimeWhispersInTheEchoingWoods: [
    {
      status: verified,
      field: 'sheet.elemental_dmg',
      pattern: /gain a (\d+)% Geo DMG Bonus/,
      wording: 'Geo DMG Bonus',
      derive: (pct) => pct,
    },
  ],
  GladiatorsFinale: [
    {
      status: verified,
      field: 'hitDmg.normal',
      pattern: /Normal Attack DMG by (\d+)%/,
      wording: 'Normal',
      derive: (pct) => pct,
    },
  ],
  WanderersTroupe: [
    {
      status: verified,
      field: 'hitDmg.charged',
      pattern: /Charged Attack DMG by (\d+)%/,
      wording: 'Charged',
      derive: (pct) => pct,
    },
  ],
  EmblemOfSeveredFate: [
    {
      status: verified,
      field: 'burstDmgFromEr.pctOfEr',
      pattern: /Elemental Burst DMG by (\d+)% of Energy Recharge/,
      wording: 'Elemental Burst DMG',
      derive: (pct) => pct,
    },
    {
      status: verified,
      field: 'burstDmgFromEr.cap',
      pattern:
        /Elemental Burst DMG by \d+% of Energy Recharge\. A maximum of (\d+)% bonus DMG/,
      wording: 'Elemental Burst DMG',
      derive: (cap) => cap,
    },
  ],
  GoldenTroupe: [
    {
      status: verified,
      field: 'hitDmg.skill',
      pattern:
        /Increases Elemental Skill DMG by (\d+)%\. Additionally, when not on the field, Elemental Skill DMG will be further increased by (\d+)%/,
      wording: 'Elemental Skill DMG',
      derive: (base, offField) => base + offField,
    },
  ],
  ShimenawasReminiscence: (
    [
      ['hitDmg.normal', 'Normal'],
      ['hitDmg.charged', 'Charged'],
      ['hitDmg.plunge', 'Plunging'],
    ] as const
  ).map(([field, wording]) => ({
    status: verified,
    field,
    pattern: /Normal\/Charged\/Plunging Attack DMG is increased by (\d+)%/,
    wording,
    derive: (pct: number) => pct,
  })),
  HeartOfDepth: (
    [
      ['hitDmg.normal', 'Normal'],
      ['hitDmg.charged', 'Charged'],
    ] as const
  ).map(([field, wording]) => ({
    status: verified,
    field,
    pattern: /Normal Attack and Charged Attack DMG by (\d+)%/,
    wording,
    derive: (pct: number) => pct,
  })),
  DesertPavilionChronicle: [
    {
      status: 'mismatch',
      curated: 80,
      reason:
        'The text grants one 40% to Charged Attacks. There is no separate unconditional Charged Attack bonus to add to it.',
      field: 'hitDmg.charged',
      pattern:
        /Normal, Charged, and Plunging Attack DMG will increase by (\d+)%/,
      wording: 'Charged',
      derive: (pct) => pct,
    },
    {
      status: verified,
      field: 'hitDmg.normal',
      pattern:
        /Normal, Charged, and Plunging Attack DMG will increase by (\d+)%/,
      wording: 'Normal',
      derive: (pct) => pct,
    },
    {
      status: verified,
      field: 'hitDmg.plunge',
      pattern:
        /Normal, Charged, and Plunging Attack DMG will increase by (\d+)%/,
      wording: 'Plunging',
      derive: (pct) => pct,
    },
  ],
  RetracingBolide: (
    [
      ['hitDmg.normal', 'Normal'],
      ['hitDmg.charged', 'Charged'],
    ] as const
  ).map(([field, wording]) => ({
    status: verified,
    field,
    pattern: /(\d+)% Normal and Charged Attack DMG/,
    wording,
    derive: (pct: number) => pct,
  })),
  LongNightsOath: [
    {
      status: verified,
      field: 'hitDmg.plunge',
      pattern:
        /Plunging Attacks deal (\d+)% increased DMG for 6s\. Max (\d+) stacks/,
      wording: 'Plunging',
      derive: (perStack, stacks) => perStack * stacks,
      uptime: (_perStack, stacks) => `${stacks} Radiance Everlasting stacks`,
    },
  ],
  FinaleOfTheDeepGalleries: [
    {
      status: verified,
      field: 'hitDmg.normal',
      pattern: /Normal Attack DMG is increased by (\d+)%/,
      wording: 'Normal',
      derive: (pct) => pct,
    },
  ],
};

/**
 * KNOWN GAP: 4pc sets in the game that are neither curated nor listed in
 * `UNMODELLED_FOUR_PIECE`, so a build wearing one is scored without it and the
 * UI says nothing. Remove a key once the table covers it.
 */
export const UNLISTED_FOUR_PIECE: readonly string[] = [
  'ADayCarvedFromRisingWinds',
  'Adventurer',
  'AubadeOfMorningstarAndMoon',
  'Berserker',
  'BloodstainedChivalry',
  'BraveHeart',
  'CelestialGift',
  'DefendersWill',
  'Gambler',
  'HeartOfTheFurnace',
  'Instructor',
  'LuckyDog',
  'MaidenBeloved',
  'MartialArtist',
  'NightOfTheSkysUnveiling',
  'ResolutionOfSojourner',
  'ScarletProof',
  'Scholar',
  'SilkenMoonsSerenade',
  'TheExile',
  'Thundersoother',
  'TinyMiracle',
  'TravelingDoctor',
  'VourukashasGlow',
];
