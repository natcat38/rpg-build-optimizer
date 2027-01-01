/**
 * What to look for on relics, given the light cone worn now.
 *
 * A character page already includes what the light cone gives. So comparing it
 * with a guide's targets shows what the relics still have to add, and the
 * answer changes with the light cone.
 *
 * No damage estimate here. Average crit from the character page was compared
 * with a simulation and failed for all ten builds tried: bonuses gained during
 * a fight change which stat is worth more (docs/research/hsr-guide-check.md).
 */
import type { Member } from './rank';
import { CONE_SCORES, TARGETS, type Goal } from './targets';
import type { GoalStat, Stat } from './types';

/** The main stat of a level 15, five-star relic. */
const MAIN: Partial<Record<Stat, number>> = {
  'Effect Hit Rate': 43.2,
  'Break Effect': 64.8,
};

export interface Gap {
  goal: Goal;
  value: number;
}

export interface BetterCone {
  lightCone: string;
  /** Percent more damage. Two numbers when two guides score it. */
  low: number;
  high: number;
}

export interface Advice {
  /** Not filled in yet. Nothing below is worked out until this is empty. */
  missing: GoalStat[];
  /** Below the guide's target, in the guide's order. */
  short: Gap[];
  /** At the guide's target. */
  enough: Gap[];
  /** The small stat to look for. */
  next?: GoalStat;
  /** A main stat worth changing. */
  swap?: { slot: 'body' | 'rope'; from: Stat; to: Stat };
  better: BetterCone[];
  note?: string;
}

/** The guide's targets, with any that only hold for the light cone worn. */
export function goalsFor({ build, answers }: Member): Goal[] {
  const { goals, byCone } = TARGETS[build.id];
  const own = byCone?.[answers.lightCone ?? ''];
  if (!own) return goals;
  return goals.some((g) => g.stat === own.stat)
    ? goals.map((g) => (g.stat === own.stat ? own : g))
    : [own, ...goals];
}

/** Listed light cones that beat the one worn. When two guides score both, they
 *  have to agree. */
export function betterCones({ build, agreed, answers }: Member): BetterCone[] {
  const worn = answers.lightCone ?? '';
  const lists = (CONE_SCORES[build.id] ?? []).filter((l) => l[worn]);
  return agreed.lightCones
    .flatMap((lightCone) => {
      const gains = lists
        .filter((l) => l[lightCone])
        .map((l) => (l[lightCone] / l[worn] - 1) * 100);
      return gains.length && gains.every((g) => g >= 1)
        ? [{ lightCone, low: Math.min(...gains), high: Math.max(...gains) }]
        : [];
    })
    .sort((a, b) => b.high - a.high);
}

export function advise(m: Member): Advice {
  const { build, agreed, answers, gear } = m;
  const stats = gear.stats ?? {};
  const goals = goalsFor(m);
  const { note } = TARGETS[build.id];
  const worn = answers.lightCone;
  const advice: Advice = {
    missing: goals.map((g) => g.stat).filter((s) => stats[s] === undefined),
    short: [],
    enough: [],
    better: betterCones(m),
    note:
      note &&
      worn &&
      worn !== 'other' &&
      note.cones.includes(worn) === note.worn
        ? note.text
        : undefined,
  };
  if (advice.missing.length) return advice;

  const all = goals.map((goal) => ({ goal, value: stats[goal.stat]! }));
  advice.short = all.filter(({ goal, value }) => value < (goal.min ?? 0));
  advice.enough = all.filter(({ goal, value }) => value >= (goal.min ?? 1e9));

  // The guide's order. Once the targets are met, CRIT Rate only goes on to a top
  // the guide gives: a fight usually adds the rest.
  advice.next = (
    advice.short[0] ??
    all.find(
      ({ goal, value }) =>
        value <
        (goal.max ??
          (goal.stat === 'CRIT Rate' ? (goal.min ?? 100) : Infinity)),
    )
  )?.goal.stat;

  const first = advice.short[0];
  const slot =
    first?.goal.stat === 'Effect Hit Rate'
      ? 'body'
      : first?.goal.stat === 'Break Effect'
        ? 'rope'
        : undefined;
  const to = first?.goal.stat as Stat;
  const from = slot && gear[slot];
  if (
    slot &&
    from &&
    from !== to &&
    agreed.mainStats[slot] !== 'any' &&
    agreed.mainStats[slot].includes(to) &&
    first.goal.min! - first.value >= MAIN[to]! / 2
  )
    advice.swap = { slot, from, to };
  return advice;
}
