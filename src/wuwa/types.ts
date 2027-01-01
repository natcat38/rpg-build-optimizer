/** Shapes for the WuWa tab. Each game is its own module (ADR-0029). */

export type SkillKey = 'basic' | 'skill' | 'forte' | 'liberation' | 'intro';

export type Stat =
  | 'CRIT Rate'
  | 'CRIT DMG'
  | 'ATK%'
  | 'HP%'
  | 'Energy Regen'
  | 'Healing Bonus'
  | 'Electro DMG'
  | 'Spectro DMG'
  | 'Basic Attack DMG'
  | 'Resonance Skill DMG'
  | 'Resonance Liberation DMG';

export type WeaponType = 'rectifier' | 'sword';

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
  cost3a: Stat[];
  cost3b: Stat[];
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

export interface Build {
  id: string;
  characterKey: string;
  /** Only when a character can be built more than one way. */
  label?: string;
  guides: [GuideBuild, GuideBuild];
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

export interface Team {
  id: string;
  name: string;
  /** Who rates it, in plain words. */
  rating: string;
  mode: string;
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
}

/** Saved per build, because two builds can need different gear. */
export interface GearAnswers {
  set?: boolean;
  mainStats?: boolean;
}
