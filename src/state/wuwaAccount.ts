import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';
import {
  BUILDS,
  CHARACTERS,
  SETS,
  STAT_LIMITS,
  TEAMS,
  WEAPONS,
} from '../wuwa/data';
import { slotKey } from '../wuwa/rank';
import type { Answers, GearAnswers, SkillKey } from '../wuwa/types';

interface Saved {
  /** characterKey -> answers; key presence = the player has them. */
  characters: Record<string, Answers>;
  /** buildId -> answers. */
  gear: Record<string, GearAnswers>;
  lastTeam?: string;
  /** `team:slot` -> characterKey. */
  swaps: Record<string, string>;
}

interface WuwaAccount extends Saved {
  setCharacter: (key: string, answers: Answers) => void;
  setGear: (buildId: string, gear: GearAnswers) => void;
  removeCharacter: (key: string) => void;
  setTeam: (id: string) => void;
  setSwap: (teamId: string, slot: number, characterKey: string) => void;
  /** Put back answers saved before the last change. */
  restore: (saved: Pick<Saved, 'characters' | 'gear'>) => void;
}

const CRIT = ['CRIT Rate', 'CRIT DMG'] as const;
const SKILLS: SkillKey[] = ['basic', 'skill', 'forte', 'liberation', 'intro'];

const object = (v: unknown): Record<string, unknown> =>
  typeof v === 'object' && v !== null ? (v as Record<string, unknown>) : {};
const has = (o: object, key: string) => Object.keys(o).includes(key);
const whole = (v: unknown, max: number) =>
  Number.isInteger(v) && (v as number) >= 1 && (v as number) <= max
    ? (v as number)
    : undefined;
/** Loose limits: they catch junk, not unusual builds. */
const percent = (v: unknown, min: number, max: number) =>
  typeof v === 'number' && v >= min && v <= max ? v : undefined;
const bool = (v: unknown) => (typeof v === 'boolean' ? v : undefined);

/** Saved data is untrusted: an answer that no longer fits goes back to blank,
 *  so it is asked for again, and the rest of the character survives. */
function readAnswers(key: string, v: unknown): Answers {
  const a = object(v);
  const skills = object(a.skills);
  const weapon = (w: unknown, extra: string) =>
    typeof w === 'string' &&
    (w === extra ||
      (has(WEAPONS, w) && WEAPONS[w].type === CHARACTERS[key].weaponType))
      ? w
      : undefined;
  return {
    level: whole(a.level, 90),
    weapon: weapon(a.weapon, 'other'),
    spareWeapon: weapon(a.spareWeapon, 'none'),
    skills: Object.fromEntries(
      SKILLS.flatMap((k) => {
        const level = whole(skills[k], 10);
        return level ? [[k, level]] : [];
      }),
    ),
    critRate: percent(a.critRate, ...STAT_LIMITS.critRate),
    critDmg: percent(a.critDmg, ...STAT_LIMITS.critDmg),
    energyRegen: percent(a.energyRegen, ...STAT_LIMITS.energyRegen),
  };
}

export const useWuwaAccount = create<WuwaAccount>()(
  persist(
    (set) => ({
      characters: {},
      gear: {},
      swaps: {},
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
      setSwap: (teamId, slot, characterKey) =>
        set((s) => ({
          swaps: { ...s.swaps, [slotKey(teamId, slot)]: characterKey },
        })),
      restore: ({ characters, gear }) => set({ characters, gear }),
    }),
    {
      name: 'rpg-build-optimizer/wuwa-account',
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
              .map(([id, v]) => {
                const g = object(v);
                return [
                  id,
                  {
                    set: bool(g.set),
                    mainStats: bool(g.mainStats),
                    wearing: SETS.find((s) => s === g.wearing),
                    cost4: CRIT.find((s) => s === g.cost4),
                  },
                ];
              }),
          ),
          // One that no longer fits its slot is ignored by `lineup`.
          swaps: Object.fromEntries(
            Object.entries(object(p.swaps)).filter(
              (e): e is [string, string] =>
                typeof e[1] === 'string' && has(CHARACTERS, e[1]),
            ),
          ),
          lastTeam: TEAMS.find((t) => t.id === p.lastTeam)?.id,
        };
      },
    },
  ),
);
