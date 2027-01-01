/**
 * Picks the one next step for a team. The order is in
 * docs/scope/HSR_Tech_Scope.md, section 2.3. A rule of thumb, not a damage
 * calculation.
 */
import { agree, type Agreed, type SpeedTarget } from './compare';
import { BUILDS, LIGHT_CONES } from './data';
import { advise, betterCones, type Advice } from './optimise';
import type {
  Answers,
  Build,
  GearAnswers,
  Mode,
  SkillKey,
  Team,
  Worn,
} from './types';

/** The game's cap. */
export const LEVEL_TARGET = 80;

/** The game's caps, before extra copies of a character raise them. */
export const SKILL_CAP: Record<SkillKey, 6 | 10> = {
  basic: 6,
  skill: 10,
  ultimate: 10,
  talent: 10,
  memoSkill: 6,
  memoTalent: 6,
  elation: 10,
};

/** Our own pacing up to the caps: [stops at 10, stops at 6]. */
const SKILL_STOPS = [
  [6, 4],
  [8, 6],
  [10, 6],
];

/** One box of the checklist, in order. */
export type Part = 'level' | 'lightCone' | 'skills' | 'relics' | 'stats';
export type GearPart = 'relics' | 'ornaments';

export interface SkillRaise {
  skill: SkillKey;
  to: number;
}

export type Step =
  /** `what` finishes the sentence "Tell us Castorice's ...". */
  | { kind: 'ask'; part: Part; what: string; skill?: SkillKey }
  | { kind: 'level'; part: 'level' }
  | { kind: 'equip' | 'buy'; part: 'lightCone'; lightCone: string }
  | { kind: 'bonus'; part: 'skills' }
  | { kind: 'skills'; part: 'skills'; raise: SkillRaise[] }
  | { kind: 'set' | 'mains'; part: 'relics'; gear: GearPart }
  | { kind: 'speed'; part: 'stats'; target: SpeedTarget }
  /** Waits until nobody has anything else to do. */
  | { kind: 'stat'; part: 'stats'; advice: Advice }
  | { kind: 'small'; part?: undefined };

export interface Member {
  characterKey: string;
  build: Build;
  agreed: Agreed;
  /** A listed light cone that takes no luck to get: free before paid. */
  forSale?: string;
  owned: boolean;
  main: boolean;
  answers: Answers;
  gear: GearAnswers;
}

export interface Account {
  characters: Record<string, Answers>;
  gear: Record<string, GearAnswers>;
}

export function lineup(team: Team, account: Account): Member[] {
  return team.members.map((id, i) => {
    const build = BUILDS[id];
    const answers = account.characters[build.characterKey];
    const agreed = agree(build);
    const forSale = agreed.lightCones.filter((c) => LIGHT_CONES[c].from);
    return {
      characterKey: build.characterKey,
      build,
      agreed,
      forSale: forSale.find((c) => !LIGHT_CONES[c].paid) ?? forSale[0],
      owned: answers !== undefined,
      main: i === 0,
      answers: answers ?? { skills: {} },
      gear: account.gear[id] ?? {},
    };
  });
}

/** What to raise to reach the lowest stop that some skill has not reached. */
export function nextRaise(
  skills: SkillKey[],
  levels: Answers['skills'],
): SkillRaise[] {
  for (const [ten, six] of SKILL_STOPS) {
    const raise = skills
      .map((skill) => ({ skill, to: SKILL_CAP[skill] === 6 ? six : ten }))
      .filter(({ skill, to }) => (levels[skill] ?? 0) < to);
    if (raise.length) return raise;
  }
  return [];
}

export const speedOk = ({ min, under }: SpeedTarget, speed: number) =>
  speed >= (min ?? 0) && speed < (under ?? Infinity);

/** Owns a better light cone that is not equipped. */
export const hasSpare = (m: Member) => {
  const { lightCone, spareLightCone: spare } = m.answers;
  return lightCone === 'other'
    ? !!spare && spare !== 'none' && spare !== 'later'
    : betterCones(m).some((c) => c.lightCone === spare);
};

/** The first unmet step for one character. A blank stops here and is asked for. */
export function firstStep(m: Member): Step {
  const { answers: a, gear, agreed } = m;
  const ask = (part: Part, what: string): Step => ({ kind: 'ask', part, what });

  if (a.level === undefined) return ask('level', 'level');
  if (a.level < LEVEL_TARGET) return { kind: 'level', part: 'level' };

  const offList = a.lightCone === 'other';
  if (a.lightCone === undefined) return ask('lightCone', 'light cone');
  if (offList && a.spareLightCone === undefined)
    return ask('lightCone', 'spare light cones');
  if (hasSpare(m))
    return { kind: 'equip', part: 'lightCone', lightCone: a.spareLightCone! };
  const buy: Step | undefined =
    offList && m.forSale
      ? { kind: 'buy', part: 'lightCone', lightCone: m.forSale }
      : undefined;
  // Icy Veins' levelling guide puts the light cone right after levels. One that
  // costs real money waits until the end.
  if (buy && a.spareLightCone === 'none' && !LIGHT_CONES[m.forSale!].paid)
    return buy;

  if (a.bonus === undefined) return ask('skills', 'bonus abilities');
  if (!a.bonus) return { kind: 'bonus', part: 'skills' };
  const blank = agreed.skills.find((k) => a.skills[k] === undefined);
  if (blank)
    return { kind: 'ask', part: 'skills', what: 'level', skill: blank };
  const raise = nextRaise(agreed.skills, a.skills);
  if (raise.length) return { kind: 'skills', part: 'skills', raise };

  // New pieces are needed anyway, so a set and its main stats are one step.
  // Relics and ornaments come from different activities, so they are two.
  for (const piece of ['relics', 'ornaments'] as const) {
    const worn: Worn = gear[piece] ?? {};
    const name = piece === 'relics' ? 'relic' : 'ornament';
    const part = 'relics';
    if (worn.set === undefined) return ask(part, `${name} set`);
    if (!worn.set) return { kind: 'set', part, gear: piece };
    if (worn.mainStats === undefined) return ask(part, `${name} main stats`);
    if (!worn.mainStats) return { kind: 'mains', part, gear: piece };
  }

  if (agreed.speed) {
    if (gear.speed === undefined) return ask('stats', 'Speed');
    if (!speedOk(agreed.speed, gear.speed))
      return { kind: 'speed', part: 'stats', target: agreed.speed };
  }

  if (buy) return buy;

  const advice = advise(m);
  if (advice.missing.length) return ask('stats', 'stats');
  return advice.short.length || advice.swap
    ? { kind: 'stat', part: 'stats', advice }
    : { kind: 'small' };
}

/** Finding better relics never ends, so it must not hold up a teammate. */
const waits = (s: Step) =>
  s.kind === 'small' ||
  s.kind === 'stat' ||
  (s.kind === 'ask' && s.what === 'stats');

/** Main damage dealer first, then the others in team order. */
export function nextStep(
  members: Member[],
): { member: Member; step: Step } | undefined {
  const all = members
    .filter((m) => m.owned)
    .map((member) => ({ member, step: firstStep(member) }));
  return (
    all.find((x) => !waits(x.step)) ??
    all.find((x) => x.step.kind === 'ask') ??
    all.find((x) => x.step.kind === 'stat') ??
    all[0]
  );
}

/** The saved answers after doing `step`. */
export function applyStep(
  { answers, gear }: Member,
  step: Step,
): { answers: Answers; gear: GearAnswers } {
  switch (step.kind) {
    case 'level':
      return { answers: { ...answers, level: LEVEL_TARGET }, gear };
    case 'equip':
    case 'buy':
      return {
        answers: {
          ...answers,
          lightCone: step.lightCone,
          spareLightCone: undefined,
        },
        // A light cone is part of every number except Speed.
        gear: { ...gear, stats: undefined },
      };
    case 'bonus':
      return { answers: { ...answers, bonus: true }, gear };
    case 'skills':
      return {
        answers: {
          ...answers,
          skills: {
            ...answers.skills,
            ...Object.fromEntries(step.raise.map((r) => [r.skill, r.to])),
          },
        },
        gear,
      };
    case 'set':
    case 'mains':
      // New pieces change every number, so the old ones are asked for again.
      return {
        answers,
        gear: {
          ...gear,
          [step.gear]: { set: true, mainStats: true },
          speed: undefined,
          stats: undefined,
          body: undefined,
          rope: undefined,
        },
      };
    case 'speed': {
      const { min, under } = step.target;
      return { answers, gear: { ...gear, speed: min ?? under! - 1 } };
    }
    default:
      return { answers, gear };
  }
}

/** True once the season a team list was counted in has ended. */
export const isOutOfDate = (mode: Pick<Mode, 'endsOn'>, now = new Date()) =>
  // Swedish dates are written YYYY-MM-DD.
  now.toLocaleDateString('sv-SE') >= mode.endsOn;
