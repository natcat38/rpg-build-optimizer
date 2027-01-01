/** Shapes for the WuWa tab. Each game is its own module (ADR-0029). */

export type SkillKey = 'basic' | 'skill' | 'forte' | 'liberation' | 'intro';

export type Stat =
  | 'CRIT Rate'
  | 'CRIT DMG'
  | 'ATK%'
  | 'HP%'
  | 'Energy Regen'
  | 'Healing Bonus'
  | 'DEF%'
  | 'ATK'
  | 'HP'
  | 'DEF'
  | 'Aero DMG'
  | 'Electro DMG'
  | 'Fusion DMG'
  | 'Glacio DMG'
  | 'Havoc DMG'
  | 'Spectro DMG'
  | 'Basic Attack DMG'
  | 'Heavy Attack DMG'
  | 'Resonance Skill DMG'
  | 'Resonance Liberation DMG';

export type WeaponType =
  'broadblade' | 'gauntlets' | 'pistols' | 'rectifier' | 'sword';

export interface Source {
  name: string;
  url: string;
  /** YYYY-MM-DD, when we read it. */
  checkedOn: string;
  /** YYYY-MM-DD, the guide's own date. */
  updatedOn: string;
  /** Only some guides say. */
  gameVersion?: string;
}

/** Any stat in a slot's list is right. */
export interface MainStats {
  cost4: Stat[];
  /** Instead of the two 3-cost echoes, with a third 1-cost. */
  second4?: Stat[];
  cost3a?: Stat[];
  cost3b?: Stat[];
  cost1: Stat[];
}

export interface GuideBuild {
  source: Source;
  /** Weapon names, best first. */
  weapons: string[];
  /** One to three, best first. */
  topSkills: SkillKey[];
  /** Any of these is right. */
  sets: string[];
  mainStats: MainStats;
  subStats: Stat[];
}

/** CRIT Rate and CRIT DMG added in a fight, as percentages. */
export type CritBonus = [rate: number, dmg: number];

export interface Build {
  id: string;
  characterKey: string;
  /** Only when a character can be built more than one way. */
  label?: string;
  /** One or two. With one, the app says so. */
  guides: [GuideBuild, GuideBuild?];
  /** Why this set, when the character's usual one is wrong for this team. */
  setNote?: string;
  /** Needed for the damage estimate. Without it, the build gets none. */
  numbers?: {
    /** Energy Regen to aim for. More than this is spare. */
    energy: number;
    /** Weapon -> damage, the best one being 100. Missing for a support. */
    weaponScores?: Record<string, number>;
    /** What a set gives this character. The game's stats page leaves it out. */
    setCrit?: Record<string, CritBonus>;
    /** The same, from the character's own kit, without Resonance Chain. */
    ownCrit?: CritBonus;
    /** Something that comes before crit for this character. */
    first?: string;
  };
}

export interface Character {
  name: string;
  element: string;
  weaponType: WeaponType;
}

export interface Weapon {
  type: WeaponType;
  battlePass?: true;
}

export type Tier = 'T0' | 'T0.5' | 'T1' | 'T1.5' | 'T2' | 'T3' | 'T4';

export interface Team {
  id: string;
  name: string;
  /** Its group for each mode, when it is on that list. */
  tower?: Tier;
  wastes?: Tier;
  gameVersion: string;
  /** YYYY-MM-DD, after this the team is out of date. */
  reviewBy: string;
  source: Source;
  /** Three slots, main damage dealer first. */
  slots: { characterKey: string; buildId: string }[][];
}

/** One character's saved answers. A missing field is a blank, never a zero. */
export interface Answers {
  level?: number;
  /** A weapon name, or 'other'. */
  weapon?: string;
  /** A weapon name, or 'none'. Only asked when `weapon` is 'other'. */
  spareWeapon?: string;
  skills: Partial<Record<SkillKey, number>>;
  /** Percentages as the game's stats page shows them, out of a fight. */
  critRate?: number;
  critDmg?: number;
  energyRegen?: number;
}

/** Saved per build, because two builds can need different gear. */
export interface GearAnswers {
  set?: boolean;
  mainStats?: boolean;
  /** Which set, asked only when two would pass. */
  wearing?: string;
  /** The 4-cost echo's main stat now. */
  cost4?: 'CRIT Rate' | 'CRIT DMG';
}
