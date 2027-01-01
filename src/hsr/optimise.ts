/**
 * What to look for on relics, given the light cone worn now.
 *
 * A character page already includes what the light cone gives. So comparing it
 * with a guide's targets shows what the relics still have to add, and the
 * answer changes with the light cone.
 *
 * ponytail: the only damage estimate is average crit, 1 + rate x damage, from
 * the character page (docs/research/2026-12-31-hsr-damage-verification.md).
 * Bonuses gained during a fight need every character's kit, so they are not
 * counted.
 */
import type { Member } from './rank';
import { CONE_SCORES, TARGETS, type Goal } from './targets';
import type { GoalStat, Stat } from './types';

/** An average small stat on a five-star relic. */
const ROLL = { 'CRIT Rate': 2.916, 'CRIT DMG': 5.832 };
/** The main stat of a level 15, five-star relic. */
const MAIN: Partial<Record<Stat, number>> = {
  'CRIT Rate': 32.4,
  'CRIT DMG': 64.8,
  'Effect Hit Rate': 43.2,
  'Break Effect': 64.8,
};
/** Our own rule: a smaller gain is not worth farming a new main stat for. */
const WORTH_IT = 3;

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
  /** The small stat to look for. `percent` is missing when we can't tell. */
  next?: { stat: GoalStat; percent?: number };
  /** A main stat worth changing. */
  swap?: { slot: 'body' | 'rope'; from: Stat; to: Stat; percent?: number };
  /** The crit body piece worn now is the right one. */
  keep?: Stat;
  /** The guides want the other crit body piece, but by these numbers it gains
   *  little or nothing. */
  noRush?: { from: Stat; to: Stat; percent: number };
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

const average = (rate: number, dmg: number) =>
  1 + (Math.min(Math.max(rate, 0), 100) / 100) * (dmg / 100);

const isCrit = (s?: string): s is 'CRIT Rate' | 'CRIT DMG' =>
  s === 'CRIT Rate' || s === 'CRIT DMG';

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

  // Crit damage only means something for a character who wants both.
  const rate = stats['CRIT Rate'];
  const dmg = stats['CRIT DMG'];
  const deals = goals.filter((g) => isCrit(g.stat)).length === 2;
  const top = goals.find((g) => g.stat === 'CRIT Rate')?.max ?? 100;
  const gain = (addRate: number, addDmg: number) =>
    (average(Math.min(rate! + addRate, Math.max(top, rate!)), dmg! + addDmg) /
      average(rate!, dmg!) -
      1) *
    100;
  const roll = (s: GoalStat) =>
    !deals || !isCrit(s)
      ? undefined
      : s === 'CRIT Rate'
        ? gain(ROLL[s], 0)
        : gain(0, ROLL[s]);

  const open = advice.short.length
    ? advice.short
    : all.filter(
        ({ goal, value }) =>
          value < (goal.max ?? (goal.stat === 'CRIT Rate' ? 100 : Infinity)),
      );
  let next = open[0]?.goal.stat;
  if (isCrit(next)) {
    const other = next === 'CRIT Rate' ? 'CRIT DMG' : 'CRIT Rate';
    if (
      open.some((g) => g.goal.stat === other) &&
      (roll(other) ?? 0) > (roll(next) ?? 0)
    )
      next = other;
  }
  if (next) advice.next = { stat: next, percent: roll(next) };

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
  ) {
    advice.swap = { slot, from, to };
  } else if (deals && isCrit(gear.body)) {
    const other = gear.body === 'CRIT Rate' ? 'CRIT DMG' : 'CRIT Rate';
    const sign = other === 'CRIT Rate' ? 1 : -1;
    const percent = gain(sign * 32.4, sign * -64.8);
    const { body } = agreed.mainStats;
    const change = { from: gear.body, to: other as Stat, percent };
    if (percent >= WORTH_IT && body.includes(other))
      advice.swap = { slot: 'body', ...change };
    else if (body.includes(gear.body)) advice.keep = gear.body;
    else if (body.includes(other)) advice.noRush = change;
  }
  return advice;
}
