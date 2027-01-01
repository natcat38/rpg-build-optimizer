import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';
import { BUILDS, CHARACTERS, LIGHT_CONES, TEAMS } from '../hsr/data';
import { LEVEL_TARGET, SKILL_CAP } from '../hsr/rank';
import type { Answers, GearAnswers, SkillKey, Worn } from '../hsr/types';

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
  const cone = (c: unknown, extra: string) => {
    if (c === extra) return extra;
    if (typeof c !== 'string' || !has(LIGHT_CONES, c)) return;
    const { path } = LIGHT_CONES[c];
    return path === 'other' || path === CHARACTERS[key].path ? c : undefined;
  };
  return {
    level: whole(a.level, LEVEL_TARGET),
    lightCone: cone(a.lightCone, 'other'),
    spareLightCone: cone(a.spareLightCone, 'none'),
    bonus: bool(a.bonus),
    skills: Object.fromEntries(
      (Object.keys(SKILL_CAP) as SkillKey[]).flatMap((k) => {
        const level = whole(skills[k], SKILL_CAP[k]);
        return level ? [[k, level]] : [];
      }),
    ),
  };
}

function readGear(v: unknown): GearAnswers {
  const g = object(v);
  const worn = (w: unknown): Worn => ({
    set: bool(object(w).set),
    mainStats: bool(object(w).mainStats),
  });
  return {
    relics: worn(g.relics),
    ornaments: worn(g.ornaments),
    speed: whole(g.speed, 999),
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
