/** Shapes for the HSR tab. Each game is its own module (ADR-0029). */

export type Path =
  | 'Remembrance'
  | 'Elation'
  | 'Erudition'
  | 'Harmony'
  | 'Preservation'
  | 'Destruction'
  | 'Hunt'
  | 'Nihility'
  | 'Abundance';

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
  | 'Physical DMG'
  | 'Lightning DMG'
  | 'Wind DMG'
  | 'Imaginary DMG'
  | 'Effect Hit Rate'
  | 'Break Effect';

/** A number on the character page that relics can raise. Speed has its own. */
export type GoalStat =
  | 'CRIT Rate'
  | 'CRIT DMG'
  | 'Effect Hit Rate'
  | 'Break Effect'
  | 'ATK'
  | 'HP'
  | 'DEF';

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
  feet: Stat[] | 'any';
  sphere: Stat[] | 'any';
  rope: Stat[] | 'any';
}

/** What one guide says about Speed. Empty when it gives no advice we can use. */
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
  /** The guide's top three, best first. More when it ties the third place. */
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
  path: Path;
  /** Where it can be had without luck. */
  from?: string;
  /** It costs real money. */
  paid?: true;
}

export interface Team {
  id: string;
  name: string;
  /** Build ids. Four, main damage dealer first. */
  members: string[];
  /** Percent of players who used it, for each mode whose list it is on. */
  usage: Partial<Record<ModeKey, number>>;
  /** Only for a team on none of the usage lists. */
  source?: Source;
}

export type ModeKey = 'moc' | 'pf' | 'as' | 'aa';

/** An endgame mode, and the season its team list was counted in. */
export interface Mode {
  name: string;
  season: string;
  /** How many players the source counted. */
  sample: number;
  /** YYYY-MM-DD. From then on the list is out of date. */
  endsOn: string;
  source: Source;
}

/** One character's saved answers. A missing field is a blank, never a zero. */
export interface Answers {
  level?: number;
  /** A light cone name, or 'other'. */
  lightCone?: string;
  /** A better light cone they own, 'none', or 'later': none, and the free one
   *  has to wait. Has to be answered only when `lightCone` is 'other'. */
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
  /** From the character page, outside a fight. */
  stats?: Partial<Record<GoalStat, number>>;
  /** Main stats worn now, where a different one could suit better. */
  body?: Stat;
  rope?: Stat;
}

/** Main stats worth asking about, because advice depends on the one worn. */
export const BODY: Stat[] = [
  'CRIT Rate',
  'CRIT DMG',
  'Effect Hit Rate',
  'ATK%',
  'HP%',
  'DEF%',
  'Outgoing Healing',
];
export const ROPE: Stat[] = [
  'Energy Regen',
  'Break Effect',
  'ATK%',
  'HP%',
  'DEF%',
];
