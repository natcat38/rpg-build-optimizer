/** Shapes for the HSR tab. Each game is its own module (ADR-0029). */

export type Path =
  'Remembrance' | 'Elation' | 'Erudition' | 'Harmony' | 'Preservation';

export type SkillKey =
  | 'basic'
  | 'skill'
  | 'ultimate'
  | 'talent'
  /** Remembrance only. */
  | 'memoSkill'
  | 'memoTalent'
  /** Elation only. */
  | 'elation';

export type Stat =
  | 'CRIT Rate'
  | 'CRIT DMG'
  | 'ATK%'
  | 'HP%'
  | 'DEF%'
  | 'Speed'
  | 'Energy Regen'
  | 'Outgoing Healing'
  | 'Effect RES'
  | 'Quantum DMG'
  | 'Ice DMG'
  | 'Fire DMG'
  | 'Physical DMG';

export interface Source {
  name: string;
  url: string;
  /** YYYY-MM-DD, when we read it. */
  checkedOn: string;
  /** YYYY-MM-DD, the guide's own date. */
  updatedOn: string;
}

/** Any stat in a slot's list is right. Head and hands have no choice. */
export interface MainStats {
  body: Stat[];
  feet: Stat[];
  sphere: Stat[] | 'any';
  rope: Stat[] | 'any';
}

/** What one guide says about Speed. */
export interface SpeedAdvice {
  min?: number;
  /** A ceiling: Speed must stay below this. */
  under?: number;
  /** The guide counts bonuses gained during a fight. */
  inBattle?: true;
  /** The guide's advice in our words, when a number alone is not enough. */
  text?: string;
}

export interface GuideBuild {
  source: Source;
  /** Best first. */
  lightCones: string[];
  /** The guide's top three, best first. Four when it ties the third place. */
  topSkills: SkillKey[];
  /** Four-piece sets. Any of these is right. */
  relicSets: string[];
  /** Two-piece sets. Any of these is right. */
  ornamentSets: string[];
  mainStats: MainStats;
  speed: SpeedAdvice;
  subStats: Stat[];
}

export interface Build {
  id: string;
  characterKey: string;
  guides: [GuideBuild, GuideBuild];
  /** Extra advice shown with the relics or ornaments. */
  note?: { part: 'relics' | 'ornaments'; text: string };
  /** Why the Speed target matters, when it is not the usual "more turns". */
  speedWhy?: string;
}

export interface Character {
  name: string;
  path: Path;
}

export interface LightCone {
  /** 'other' = not for this character's Path, so only its stats count. */
  path: Path | 'other';
  /** Where it can be had without luck. */
  from?: string;
  /** It costs real money. */
  paid?: true;
}

export interface Team {
  id: string;
  name: string;
  /** What the source says about it, in plain words. */
  rating: string;
  mode: string;
  season: string;
  /** How many players the source counted. */
  sample: number;
  /** YYYY-MM-DD, the season's end. From then on the team is out of date. */
  reviewBy: string;
  source: Source;
  /** Build ids. Four, main damage dealer first. */
  members: string[];
}

/** One character's saved answers. A missing field is a blank, never a zero. */
export interface Answers {
  level?: number;
  /** A light cone name, or 'other'. */
  lightCone?: string;
  /** A light cone name, or 'none'. Only asked when `lightCone` is 'other'. */
  spareLightCone?: string;
  /** All three bonus abilities unlocked. */
  bonus?: boolean;
  skills: Partial<Record<SkillKey, number>>;
}

export interface Worn {
  set?: boolean;
  mainStats?: boolean;
}

/** Saved per build, because two builds can need different gear. */
export interface GearAnswers {
  relics?: Worn;
  ornaments?: Worn;
  speed?: number;
}
