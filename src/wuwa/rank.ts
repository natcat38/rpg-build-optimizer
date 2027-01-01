/**
 * Picks the one next step for a team. Order settled by the owner: see
 * docs/scope/Next_Upgrade_Tech_Scope.md, section 2.1. A rule of thumb, not a
 * damage calculation.
 */
import { agree, type Agreed } from './compare';
import { BUILDS, WEAPONS } from './data';
import type { Answers, Build, GearAnswers, SkillKey, Team } from './types';

/** Our own pacing, not from a guide. */
export const LEVEL_TARGET = 80;
/** The game's cap. Only the main damage dealer goes here, last of all. */
export const MAIN_LEVEL_TARGET = 90;
/** 10 is the game's cap; 6 and 8 are our own pacing. */
export const SKILL_STOPS = [6, 8, 10];

export type Part = 'level' | 'weapon' | 'skills' | 'gear' | 'stats';

export type Step =
  | { kind: 'ask'; part: 'level' | 'weapon' | 'spareWeapon' | 'set' | 'mains' }
  | { kind: 'ask'; part: 'skill'; skill: SkillKey }
  | { kind: 'level'; to: number }
  | { kind: 'equip' | 'buy'; weapon: string }
  | { kind: 'skills'; to: number; low: SkillKey[] }
  | { kind: 'set' | 'mains' }
  | { kind: 'small' };

export interface Member {
  characterKey: string;
  build: Build;
  agreed: Agreed;
  /** The best listed weapon money can buy, if any. */
  forSale?: string;
  owned: boolean;
  main: boolean;
  /** Who else can fill this slot. */
  others: string[];
  answers: Answers;
  gear: GearAnswers;
}

export interface Account {
  characters: Record<string, Answers>;
  gear: Record<string, GearAnswers>;
  /** `team:slot` -> the character picked over the first owned one. */
  swaps?: Record<string, string>;
}

export const slotKey = (teamId: string, slot: number) => `${teamId}:${slot}`;

/** The player's pick, or the first owned option, in each slot. Never using someone twice. A slot with
 *  nobody owned shows its first option as missing. */
export function lineup(team: Team, account: Account): Member[] {
  const used = new Set<string>();
  const members = team.slots.map((options, i) => {
    const free = options.filter((o) => !used.has(o.characterKey));
    const swap = account.swaps?.[slotKey(team.id, i)];
    const pick =
      free.find((o) => o.characterKey === swap) ??
      free.find((o) => o.characterKey in account.characters) ??
      free[0] ??
      options[0];
    used.add(pick.characterKey);
    const build = BUILDS[pick.buildId];
    const answers = account.characters[pick.characterKey];
    const agreed = agree(build);
    return {
      characterKey: pick.characterKey,
      build,
      agreed,
      forSale: agreed.weapons.find((w) => WEAPONS[w].battlePass),
      owned: answers !== undefined,
      main: i === 0,
      others: options.map((o) => o.characterKey),
      answers: answers ?? { skills: {} },
      gear: account.gear[build.id] ?? {},
    };
  });
  return members.map((m) => ({
    ...m,
    others: m.others.filter((key) => !used.has(key)),
  }));
}

/** `today` is YYYY-MM-DD. The review day itself still counts. */
export const outOfDate = (team: Team, today: string) => today > team.reviewBy;

/** Teams still in date first, then the fewest missing characters. Ties keep
 *  the list's own order. */
export function orderTeams(
  teams: Team[],
  account: Account,
  today: string,
): Team[] {
  const missing = (t: Team) =>
    lineup(t, account).filter((m) => !m.owned).length;
  return [...teams].sort(
    (a, b) =>
      Number(outOfDate(a, today)) - Number(outOfDate(b, today)) ||
      missing(a) - missing(b),
  );
}

/** The lowest stop that not every skill has reached, and the skills below it. */
export function nextStop(
  skills: SkillKey[],
  levels: Answers['skills'],
): { to: number; low: SkillKey[] } | undefined {
  for (const to of SKILL_STOPS) {
    const low = skills.filter((k) => (levels[k] ?? 0) < to);
    if (low.length) return { to, low };
  }
}

/** Listed weapons the guide scores above the one worn, best first. */
export function betterWeapons({ build, answers }: Member): string[] {
  const scores = build.numbers?.weaponScores ?? {};
  const worn = scores[answers.weapon ?? ''];
  return worn === undefined
    ? []
    : Object.keys(scores)
        .filter((w) => scores[w] > worn)
        .sort((a, b) => scores[b] - scores[a]);
}

/** Owns a better weapon that is not equipped. */
export const hasSpare = (m: Member) => {
  const { weapon, spareWeapon: spare } = m.answers;
  return weapon === 'other'
    ? !!spare && spare !== 'none'
    : betterWeapons(m).some((w) => w === spare);
};

/** The first unmet step for one character. A blank stops here and is asked for. */
export function firstStep(m: Member): Step {
  const { answers: a, gear, agreed } = m;
  const ask = (
    part: 'level' | 'weapon' | 'spareWeapon' | 'set' | 'mains',
  ): Step => ({ kind: 'ask', part });

  if (a.level === undefined) return ask('level');
  if (a.level < LEVEL_TARGET) return { kind: 'level', to: LEVEL_TARGET };

  if (a.weapon === undefined) return ask('weapon');
  const offList = a.weapon === 'other';
  if (offList && a.spareWeapon === undefined) return ask('spareWeapon');
  if (hasSpare(m)) return { kind: 'equip', weapon: a.spareWeapon! };

  const blank = agreed.skills.find((k) => a.skills[k] === undefined);
  if (blank) return { kind: 'ask', part: 'skill', skill: blank };
  const stop = nextStop(agreed.skills, a.skills);
  if (stop) return { kind: 'skills', ...stop };

  if (agreed.sets.length) {
    if (gear.set === undefined) return ask('set');
    // New echoes are needed anyway, so the set and its main stats are one step.
    if (!gear.set) return { kind: 'set' };
    if (gear.mainStats === undefined) return ask('mains');
    if (!gear.mainStats) return { kind: 'mains' };
  }

  if (offList && m.forSale) return { kind: 'buy', weapon: m.forSale };

  if (m.main && a.level < MAIN_LEVEL_TARGET)
    return { kind: 'level', to: MAIN_LEVEL_TARGET };
  return { kind: 'small' };
}

const waits = (s: Step) =>
  s.kind === 'small' || (s.kind === 'level' && s.to === MAIN_LEVEL_TARGET);

/** Main damage dealer first, then the others in team order. Level 90 waits
 *  until nobody has anything else to do. */
export function nextStep(
  members: Member[],
): { member: Member; step: Step } | undefined {
  const all = members
    .filter((m) => m.owned)
    .map((member) => ({ member, step: firstStep(member) }));
  return (
    all.find((x) => !waits(x.step)) ??
    all.find((x) => x.step.kind === 'level') ??
    all[0]
  );
}

/** The saved answers after doing `step`. */
export function applyStep(
  m: Member,
  step: Step,
): { answers: Answers; gear: GearAnswers } {
  const { answers, gear } = m;
  switch (step.kind) {
    case 'level':
      return { answers: { ...answers, level: step.to }, gear };
    case 'equip':
    case 'buy':
      return {
        answers: { ...answers, weapon: step.weapon, spareWeapon: undefined },
        gear,
      };
    case 'skills':
      return {
        answers: {
          ...answers,
          skills: {
            ...answers.skills,
            ...Object.fromEntries(step.low.map((k) => [k, step.to])),
          },
        },
        gear,
      };
    case 'set':
      return { answers, gear: { set: true, mainStats: true } };
    case 'mains':
      return { answers, gear: { ...gear, mainStats: true } };
    default:
      return { answers, gear };
  }
}
