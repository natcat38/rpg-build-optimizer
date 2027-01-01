/**
 * What one more upgrade is worth for a character who is already built.
 *
 * Everything here compares a character with themselves, so skill multipliers,
 * enemy defence and resistance cancel out. What is left is the average crit
 * multiplier, 1 + rate x (damage - 1), which every source we checked agrees on
 * (docs/research/2026-12-31-wuwa-damage-verification.md). Weapons are not
 * calculated here: their scores are Prydwen's.
 *
 * ponytail: crit only. ATK% and skill damage substats need the character's full
 * stat sheet, so they get no number until that is asked for.
 */
import { CRIT_CHECKED, WEAPONS_CHECKED } from './checked';
import type { Member } from './rank';
import type { Answers, CritBonus } from './types';

type Crit = 'CRIT Rate' | 'CRIT DMG';

/** The middle of each substat's range: 6.3 to 10.5, and 12.6 to 21. */
export const ROLL: Record<Crit, number> = {
  'CRIT Rate': 8.4,
  'CRIT DMG': 16.8,
};
/** The main stat of a level 25, five-star, 4-cost echo. */
export const MAIN_4: Record<Crit, number> = { 'CRIT Rate': 22, 'CRIT DMG': 44 };
/** The smallest Energy Regen substat: less spare than this can't be traded. */
const ENERGY_ROLL = 6.8;

/** Crit a character gives the whole team, from their own stats. Undefined when
 *  we weren't told the stat. */
const TEAM_CRIT: Record<
  string,
  (a: Answers, receiver: string) => CritBonus | undefined
> = {
  'the-shorekeeper': ({ energyRegen: e }) =>
    e === undefined
      ? undefined
      : [Math.min(12.5, e * 0.05), Math.min(25, e * 0.1)],
  // Silvered Dream: Echo Skill damage only, which is nearly all Sigrika deals.
  lily: ({ energyRegen: e }, receiver) => {
    if (receiver !== 'sigrika') return [0, 0];
    if (e === undefined) return undefined;
    const rate = Math.min(10, Math.max(0, e - 190) / 7);
    return [rate, rate * 2];
  },
  // Sundering Strike: 2% for each 1% of CRIT Rate over 50%.
  qiuyuan: ({ critRate: r }) =>
    r === undefined ? undefined : [0, Math.min(30, Math.max(0, r - 50) * 2)],
};

export interface Gain {
  stat: Crit;
  /** Percent more damage for this character alone. */
  percent: number;
  /** Close enough to the simulation to show `percent`. */
  checked: boolean;
}

export interface Upgrade {
  weapon: string;
  percent: number;
  checked: boolean;
}

export type Advice =
  | { kind: 'ask' }
  | { kind: 'support'; energy: number; target: number }
  | {
      kind: 'damage';
      /** Crit in a fight, with the set and teammates. */
      rate: number;
      dmg: number;
      /** One more middle-sized substat, best first. Zero means wasted. */
      subs: Gain[];
      /** What comes before crit for this character, if anything. */
      first?: string;
      /** Changing the 4-cost main stat, when we know the one worn now. */
      main4?: Gain;
      /** Energy Regen above what the guide asks for, when it's enough to trade. */
      spareEnergy?: number;
      /** What the guide asks for, when the character is below it. */
      energyTarget?: number;
      /** Better weapons, nearest first. */
      weapons: Upgrade[];
      /** A teammate gives crit, but we don't know how much yet. */
      buffUnknown: boolean;
    };

/** The set worn now, or undefined when two would pass and we weren't told. */
export function wornSet({ agreed, gear }: Member): string | undefined {
  if (!gear.set) return undefined;
  return agreed.sets.length === 1 ? agreed.sets[0] : gear.wearing;
}

const average = (rate: number, dmg: number) =>
  1 + (Math.min(Math.max(rate, 0), 100) / 100) * (dmg / 100 - 1);

/** Undefined when the build has no numbers, or the character isn't owned. */
export function advise(m: Member, team: Member[]): Advice | undefined {
  const { numbers } = m.build;
  const { critRate, critDmg, energyRegen, weapon } = m.answers;
  if (!numbers || !m.owned) return undefined;
  const { energy: target, weaponScores, setCrit, ownCrit } = numbers;
  // Everyone starts at 100%, so a target of 100 is always met.
  if (energyRegen === undefined && (!weaponScores || target > 100))
    return { kind: 'ask' };
  if (!weaponScores) return { kind: 'support', energy: energyRegen!, target };
  // Guessing between two sets could move the answer a lot.
  if (
    critRate === undefined ||
    critDmg === undefined ||
    (setCrit && m.gear.set && !wornSet(m))
  )
    return { kind: 'ask' };

  const [setRate, setDmg] = setCrit?.[wornSet(m) ?? ''] ?? [0, 0];
  const [ownRate, ownDmg] = ownCrit ?? [0, 0];
  let rate = critRate + setRate + ownRate;
  let dmg = critDmg + setDmg + ownDmg;
  let buffUnknown = false;
  // Includes the character: a team buff covers its giver too, and the stats
  // page, read outside a fight, doesn't show it. So nothing is counted twice.
  for (const mate of team) {
    const buff = TEAM_CRIT[mate.characterKey];
    if (!buff || !mate.owned) continue;
    const given = buff(mate.answers, m.characterKey);
    if (!given) buffUnknown = true;
    else {
      rate += given[0];
      dmg += given[1];
    }
  }

  const now = average(rate, dmg);
  const gain = (addRate: number, addDmg: number) =>
    (average(rate + addRate, dmg + addDmg) / now - 1) * 100;
  const checked = CRIT_CHECKED.has(m.build.id);
  const subs: Gain[] = [
    {
      stat: 'CRIT Rate' as const,
      percent: gain(ROLL['CRIT Rate'], 0),
      checked,
    },
    {
      stat: 'CRIT DMG' as const,
      percent: gain(0, ROLL['CRIT DMG']),
      checked,
    },
  ].sort((a, b) => b.percent - a.percent);

  const { cost4 } = m.gear;
  const main4: Gain | undefined =
    cost4 === 'CRIT Rate'
      ? {
          stat: 'CRIT DMG',
          percent: gain(-MAIN_4['CRIT Rate'], MAIN_4['CRIT DMG']),
          checked,
        }
      : cost4 === 'CRIT DMG'
        ? {
            stat: 'CRIT Rate',
            percent: gain(MAIN_4['CRIT Rate'], -MAIN_4['CRIT DMG']),
            checked,
          }
        : undefined;

  const spare = (energyRegen ?? target) - target;
  const known = WEAPONS_CHECKED[m.build.id] ?? [];
  const score = weapon === undefined ? undefined : weaponScores[weapon];
  return {
    kind: 'damage',
    rate,
    dmg,
    subs,
    // A main stat the guide doesn't list is not a suggestion. Neither is one
    // only the first of two 4-costs should have: the other may have it already.
    main4:
      main4 &&
      m.agreed.mainStats.cost4.includes(main4.stat) &&
      (m.agreed.mainStats.second4?.includes(main4.stat) ?? true)
        ? main4
        : undefined,
    first: numbers.first,
    spareEnergy: spare >= ENERGY_ROLL ? spare : undefined,
    energyTarget: spare < 0 ? target : undefined,
    weapons:
      score === undefined
        ? []
        : Object.entries(weaponScores)
            .filter(([, s]) => s > score)
            .sort((a, b) => a[1] - b[1])
            .map(([w, s]) => ({
              weapon: w,
              percent: (s / score - 1) * 100,
              checked: known.includes(weapon!) && known.includes(w),
            })),
    buffUnknown,
  };
}

/** The echo to look for once every other step is done: main damage dealer
 *  first, like the rest of the ranking. */
export function nextEcho(
  team: Member[],
): { member: Member; gain: Gain; best?: Upgrade } | undefined {
  for (const member of team) {
    const a = advise(member, team);
    if (a?.kind === 'damage' && a.subs[0].percent > 0)
      return {
        member,
        gain: a.subs[0],
        best: a.weapons[a.weapons.length - 1],
      };
  }
}
