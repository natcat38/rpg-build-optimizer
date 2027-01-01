/** Compares a build's two guides and keeps only what they agree on. */
import type { Build, MainStats, SkillKey, SpeedAdvice, Stat } from './types';

export type SpeedTarget = Pick<SpeedAdvice, 'min' | 'under' | 'inBattle'>;

export interface Agreed {
  /** Every light cone either guide lists, the ones on both lists first. */
  lightCones: string[];
  /** Skills both guides put at the top. */
  skills: SkillKey[];
  /** True when a guide's top skill is missing from an equally long list. */
  skillsDiffer: boolean;
  relicSets: string[];
  ornamentSets: string[];
  mainStats: MainStats;
  /** Missing when the guides do not both give a number. */
  speed?: SpeedTarget;
  subStats: Stat[];
}

const shared = <T>(a: T[], b: T[]) => a.filter((x) => b.includes(x));

/** One guide says anything works, so nothing is wrong. */
const sharedOrAny = (a: Stat[] | 'any', b: Stat[] | 'any') =>
  a === 'any' || b === 'any' ? 'any' : shared(a, b);

/** The easier of two targets: anyone who misses it fails both guides. */
function speedTarget(a: SpeedAdvice, b: SpeedAdvice): SpeedTarget | undefined {
  const inBattle = a.inBattle && b.inBattle;
  if (a.min && b.min) return { min: Math.min(a.min, b.min), inBattle };
  if (a.under && b.under)
    return { under: Math.max(a.under, b.under), inBattle };
}

export function agree({ guides: [a, b] }: Build): Agreed {
  const skills = shared(a.topSkills, b.topSkills);
  return {
    lightCones: [
      ...new Set([
        ...shared(a.lightCones, b.lightCones),
        ...a.lightCones,
        ...b.lightCones,
      ]),
    ],
    skills,
    // A guide that names fewer skills has not disagreed about the rest.
    skillsDiffer:
      skills.length < Math.min(a.topSkills.length, b.topSkills.length),
    relicSets: shared(a.relicSets, b.relicSets),
    ornamentSets: shared(a.ornamentSets, b.ornamentSets),
    mainStats: {
      body: shared(a.mainStats.body, b.mainStats.body),
      feet: shared(a.mainStats.feet, b.mainStats.feet),
      sphere: sharedOrAny(a.mainStats.sphere, b.mainStats.sphere),
      rope: sharedOrAny(a.mainStats.rope, b.mainStats.rope),
    },
    speed: speedTarget(a.speed, b.speed),
    subStats: shared(a.subStats, b.subStats),
  };
}
