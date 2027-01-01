import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';
import { BUILDS, CHARACTERS, TEAMS } from '../hsr/data';
import { LEVEL_TARGET, SKILL_CAP } from '../hsr/rank';
import { BODY, ROPE } from '../hsr/types';
import type {
  Answers,
  GearAnswers,
  GoalStat,
  SkillKey,
  Stat,
  Worn,
} from '../hsr/types';

interface Saved {
  /** characterKey -> answers; key presence = the player has them. */
  characters: Record<string, Answers>;
  /** buildId -> answers. */
  gear: Record<string, GearAnswers>;
  lastTeam?: string;
}

interface HsrAccount extends Saved {
  setCharacter: (key: string, answers: Answers) => void;
  setGear: (buildId: string, gear: GearAnswers) => void;
  removeCharacter: (key: string) => void;
  setTeam: (id: string) => void;
  /** Put back answers saved before the last change. */
  restore: (saved: Pick<Saved, 'characters' | 'gear'>) => void;
}

const object = (v: unknown): Record<string, unknown> =>
  typeof v === 'object' && v !== null ? (v as Record<string, unknown>) : {};
const has = (o: object, key: string) => Object.keys(o).includes(key);
const whole = (v: unknown, max: number) =>
  Number.isInteger(v) && (v as number) >= 1 && (v as number) <= max
    ? (v as number)
    : undefined;
const bool = (v: unknown) => (typeof v === 'boolean' ? v : undefined);

/** Saved data is untrusted: an answer that no longer fits goes back to blank,
 *  so it is asked for again, and the rest of the character survives. */
function readAnswers(key: string, v: unknown): Answers {
  const a = object(v);
  const skills = object(a.skills);
  // A character's one build has the same id.
  const cones = BUILDS[key].guides.flatMap((g) => g.lightCones);
  const cone = (c: unknown, ...extra: string[]) =>
    typeof c === 'string' && [...extra, ...cones].includes(c) ? c : undefined;
  return {
    level: whole(a.level, LEVEL_TARGET),
    lightCone: cone(a.lightCone, 'other'),
    spareLightCone: cone(a.spareLightCone, 'none', 'later'),
    bonus: bool(a.bonus),
    skills: Object.fromEntries(
      (Object.keys(SKILL_CAP) as SkillKey[]).flatMap((k) => {
        const level = whole(skills[k], SKILL_CAP[k]);
        return level ? [[k, level]] : [];
      }),
    ),
  };
}

const STATS: Record<GoalStat, number> = {
  'CRIT Rate': 999,
  'CRIT DMG': 999,
  'Effect Hit Rate': 999,
  'Break Effect': 999,
  ATK: 99999,
  HP: 99999,
  DEF: 99999,
};

function readGear(v: unknown): GearAnswers {
  const g = object(v);
  const worn = (w: unknown): Worn => ({
    set: bool(object(w).set),
    mainStats: bool(object(w).mainStats),
  });
  const stats = object(g.stats);
  const numbers = (Object.keys(STATS) as GoalStat[]).flatMap((k) => {
    const n = stats[k];
    return typeof n === 'number' && n >= 0 && n <= STATS[k] ? [[k, n]] : [];
  });
  const main = (v: unknown, options: Stat[]) => options.find((s) => s === v);
  return {
    relics: worn(g.relics),
    ornaments: worn(g.ornaments),
    speed: whole(g.speed, 999),
    stats: numbers.length ? Object.fromEntries(numbers) : undefined,
    body: main(g.body, BODY),
    rope: main(g.rope, ROPE),
  };
}

export const useHsrAccount = create<HsrAccount>()(
  persist(
    (set) => ({
      characters: {},
      gear: {},
      setCharacter: (key, answers) =>
        set((s) => ({ characters: { ...s.characters, [key]: answers } })),
      setGear: (buildId, gear) =>
        set((s) => ({ gear: { ...s.gear, [buildId]: gear } })),
      removeCharacter: (key) =>
        set((s) => ({
          characters: Object.fromEntries(
            Object.entries(s.characters).filter(([k]) => k !== key),
          ),
          gear: Object.fromEntries(
            Object.entries(s.gear).filter(
              ([id]) => BUILDS[id]?.characterKey !== key,
            ),
          ),
        })),
      setTeam: (lastTeam) => set({ lastTeam }),
      restore: ({ characters, gear }) => set({ characters, gear }),
    }),
    {
      name: 'rpg-build-optimizer/hsr-account',
      storage: createJSONStorage(() => safeStorage),
      version: 1,
      merge: (persisted, current) => {
        const p = object(persisted);
        return {
          ...current,
          characters: Object.fromEntries(
            Object.entries(object(p.characters))
              .filter(([k]) => has(CHARACTERS, k))
              .map(([k, v]) => [k, readAnswers(k, v)]),
          ),
          gear: Object.fromEntries(
            Object.entries(object(p.gear))
              .filter(([id]) => has(BUILDS, id))
              .map(([id, v]) => [id, readGear(v)]),
          ),
          lastTeam: TEAMS.find((t) => t.id === p.lastTeam)?.id,
        };
      },
    },
  ),
);
