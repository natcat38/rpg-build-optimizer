/** Compares a build's guides and keeps only what they agree on. */
import type { Build, MainStats, SkillKey, Stat } from './types';

export interface Agreed {
  /** Every weapon either guide lists, the ones on both lists first. */
  weapons: string[];
  /** Skills every guide puts in their top three. */
  skills: SkillKey[];
  /** True when a guide's top skill is missing from an equally long list. */
  skillsDiffer: boolean;
  /** Empty when the guides share no set: then there is no gear advice. */
  sets: string[];
  /** An empty slot means the guides share no stat for it. */
  mainStats: MainStats;
  subStats: Stat[];
}

const shared = <T>(a: T[], b: T[]) => a.filter((x) => b.includes(x));

/** With one guide there is nothing to compare: it agrees with itself. */
export function agree({ guides: [a, b = a] }: Build): Agreed {
  const weapons = shared(a.weapons, b.weapons);
  const skills = shared(a.topSkills, b.topSkills);
  const main = (slot: keyof MainStats) =>
    a.mainStats[slot] && shared(a.mainStats[slot], b.mainStats[slot] ?? []);
  return {
    weapons: [...new Set([...weapons, ...a.weapons, ...b.weapons])],
    skills,
    // A guide that names fewer skills has not disagreed about the rest.
    skillsDiffer:
      skills.length < Math.min(a.topSkills.length, b.topSkills.length),
    sets: shared(a.sets, b.sets),
    mainStats: {
      cost4: main('cost4') ?? [],
      second4: main('second4'),
      cost3a: main('cost3a'),
      cost3b: main('cost3b'),
      cost1: main('cost1') ?? [],
    },
    subStats: shared(a.subStats, b.subStats),
  };
}
