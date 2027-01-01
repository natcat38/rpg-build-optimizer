/** Every sentence the HSR tab says about a step. Plain words, no logic that
 *  changes the ranking. */
import { isSilent } from './compare';
import { CHARACTERS, LIGHT_CONES } from './data';
import { advise, goalsFor, type Advice, type BetterCone } from './optimise';
import {
  hasSpare,
  LEVEL_TARGET,
  nextRaise,
  speedOk,
  type GearPart,
  type Member,
  type Part,
  type SkillRaise,
  type Step,
} from './rank';
import type { GoalStat, SpeedAdvice, SkillKey, Stat } from './types';

export const SKILL_NAME: Record<SkillKey, string> = {
  basic: 'Basic ATK',
  skill: 'Skill',
  ultimate: 'Ultimate',
  talent: 'Talent',
  memoSkill: 'Pet Skill',
  memoTalent: 'Pet Talent',
  elation: 'Elation Skill',
};

export const PART_NAME: Record<Part, string> = {
  level: 'Level',
  lightCone: 'Light Cone',
  skills: 'Skills',
  relics: 'Relics',
  stats: 'Stats',
};

export const and = (items: string[]) =>
  items.length < 3
    ? items.join(' and ')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
const or = (items: Stat[] | string[] | 'any') =>
  items === 'any' ? 'any' : items.join(' or ');

export const nameOf = (m: Member) => CHARACTERS[m.characterKey].name;

export const setNames = (m: Member, part: GearPart) =>
  or(part === 'relics' ? m.agreed.relicSets : m.agreed.ornamentSets);

export function mainStatLines(m: Member, part: GearPart) {
  const { body, feet, sphere, rope } = m.agreed.mainStats;
  return part === 'relics'
    ? [`Body: ${or(body)}`, `Feet: ${or(feet)}`]
    : [`Sphere: ${or(sphere)}`, `Rope: ${or(rope)}`];
}

export const noteFor = (m: Member, part: GearPart) =>
  m.build.note?.part === part ? [m.build.note.text] : [];

export const petNote = (skills: SkillKey[]) =>
  skills.some((k) => k === 'memoSkill' || k === 'memoTalent')
    ? ['Pet skills are called memosprite skills in the game.']
    : [];

export const speedText = (s: SpeedAdvice) =>
  isSilent(s)
    ? 'no number given'
    : (s.text ?? (s.under ? `under ${s.under}` : `${s.min} or more`));

export const BATTLE_NOTE =
  'The guides count Speed during a fight. The character page can show less, so treat this as a rough check.';

/** The Speed advice when there is no number to check. */
export function speedAdvice(m: Member): string {
  const says = m.build.guides.filter((g) => !isSilent(g.speed));
  if (!says.length) return 'Neither guide gives a number.';
  const [a, b = a] = says.map((g) => speedText(g.speed));
  if (a !== b) return `Guides differ: ${a}, or ${b}.`;
  return says.length === 2
    ? `Both guides say: ${a}.`
    : `${says[0].source.name} says: ${a}.`;
}

/** "54.2%" or "3,650". */
export const amount = (stat: GoalStat, n: number) =>
  stat === 'ATK' || stat === 'HP' || stat === 'DEF'
    ? n.toLocaleString('en-GB')
    : `${n}%`;

const about = (percent: number) =>
  percent < 1 ? 'under 1%' : `about ${Math.round(percent)}%`;

export function betterText({ low, high }: BetterCone) {
  const [a, b] = [Math.round(low), Math.round(high)];
  return `${a === b ? `about ${a}%` : `${a}% to ${b}%`} more damage`;
}

const noRushLine = ({ noRush }: Advice) =>
  noRush
    ? [
        `The guides want a ${noRush.to} body piece, not ${noRush.from}. By your numbers that is ${
          noRush.percent <= -1
            ? `${about(-noRush.percent)} less damage`
            : noRush.percent < 1
              ? 'almost no change'
              : `only ${about(noRush.percent)} more damage`
        } right now, so there is no rush.`,
      ]
    : [];

const SLOT = { body: 'body piece', rope: 'rope' };

/** What the relics should add, for the light cone worn now. Best first. */
export function relicLines(a: Advice): string[] {
  const lines: string[] = [];
  const { swap, next } = a;
  if (swap)
    lines.push(
      `Change the ${SLOT[swap.slot]} from ${swap.from} to ${swap.to}${
        swap.percent ? `: ${about(swap.percent)} more damage` : ''
      }.`,
    );
  if (next)
    lines.push(
      `Look for ${next.stat} as a small stat${
        next.percent ? `: ${about(next.percent)} more damage each time` : ''
      }.`,
    );
  lines.push(...noRushLine(a));
  if (a.keep) lines.push(`Keep the ${a.keep} body piece.`);
  for (const { goal, value } of a.short)
    lines.push(
      `${goal.stat} is short: ${amount(goal.stat, value)}, and the guide asks for ${amount(goal.stat, goal.min!)}${
        goal.inBattle ? ' during a fight' : ''
      }.`,
    );
  for (const { goal, value } of a.enough)
    lines.push(
      `${goal.stat} is fine: ${amount(goal.stat, value)}. The guide asks for ${amount(goal.stat, goal.min!)}${
        goal.max !== undefined && value >= goal.max
          ? ', and more does nothing'
          : ''
      }.`,
    );
  if (a.note) lines.push(a.note);
  return lines;
}

/** "With Tomorrow, Together" */
const withCone = ({ answers: { lightCone } }: Member) =>
  lightCone && lightCone !== 'other'
    ? `With ${lightCone}`
    : 'With the light cone you have';

export const longDate = (iso: string) =>
  new Date(`${iso}T00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

const raiseLines = (m: Member, raise: SkillRaise[]) =>
  raise.map(
    ({ skill, to }) =>
      `${SKILL_NAME[skill]}: ${m.answers.skills[skill]} to ${to}`,
  );

export interface Words {
  action: string;
  hint: string[];
  why: string;
}

export function describe(m: Member, step: Step): Words {
  const name = nameOf(m);
  const { agreed, answers, gear, build } = m;
  switch (step.kind) {
    case 'ask':
      return {
        action: `Tell us ${name}'s ${
          step.skill ? `${SKILL_NAME[step.skill]} level` : step.what
        }.`,
        hint: ['We need this before we can pick the next step.'],
        why: 'We never guess a missing answer, because a wrong guess gives you wrong advice.',
      };
    case 'level':
      return {
        action: `Raise ${name} from level ${answers.level} to ${LEVEL_TARGET}.`,
        hint: [`${LEVEL_TARGET} is the highest level.`],
        why: 'Level comes first because everything else builds on it. Icy Veins lists it first too.',
      };
    case 'equip':
      return {
        action: `Give ${name} ${step.lightCone}.`,
        hint: ['You already own this light cone, so this is a quick win.'],
        why:
          answers.lightCone === 'other'
            ? `${step.lightCone} is on a guide's light cone list for ${name}. The one equipped now is not.`
            : `A guide scores it above ${answers.lightCone} for ${name}: ${betterText(
                advise(m).better.find((c) => c.lightCone === step.lightCone)!,
              )}. That holds for the guide's own test team, so treat it as an estimate.`,
      };
    case 'buy': {
      const { from, paid } = LIGHT_CONES[step.lightCone];
      return {
        action: `Get ${step.lightCone} for ${name}.`,
        hint: [
          paid
            ? `This light cone comes from ${from}, which costs real money. Skipping it is fine.`
            : `This light cone comes from ${from}. It costs no real money.`,
        ],
        why: `You own no light cone on either guide's list, and this is one you can get without luck. ${
          paid
            ? 'It comes last because it costs money.'
            : "Icy Veins' levelling guide puts the light cone right after levels, before skills and relics."
        } We can't say how much stronger it would make you.`,
      };
    }
    case 'bonus':
      return {
        action: `Unlock all three of ${name}'s bonus abilities.`,
        hint: ['They are the three big extra nodes on the Traces page.'],
        why: `Each one adds a new effect to how ${name} plays. They unlock once and never need levelling. Doing them before skill levels is our own rule of thumb.`,
      };
    case 'skills': {
      const { raise } = step;
      const same = raise.every((r) => r.to === raise[0].to);
      return {
        action: `Raise ${name}'s ${and(raise.map((r) => SKILL_NAME[r.skill]))}${
          same ? ` to ${raise[0].to}` : ''
        }.`,
        hint: [...raiseLines(m, raise), ...petNote(raise.map((r) => r.skill))],
        why: `Both guides put ${
          agreed.skills.length > 1 ? 'these skills' : 'this skill'
        } at the top for ${name}. Basic ATK and pet skills go up to 6, the others up to 10. The stops on the way are our own rule of thumb. We leave levels 9 and 10 for last because they cost a rare item.`,
      };
    }
    case 'set': {
      const relics = step.gear === 'relics';
      return {
        action: `Switch ${name} to ${setNames(m, step.gear)}.`,
        hint: [
          relics
            ? 'This is a relic set: head, hands, body and feet. Look for these main stats:'
            : 'This is an ornament set: sphere and rope. Look for these main stats:',
          ...mainStatLines(m, step.gear),
          ...noteFor(m, step.gear),
        ],
        why: `${
          build.guides.every((g) =>
            (relics ? agreed.relicSets : agreed.ornamentSets).every((s) =>
              (relics ? g.relicSets : g.ornamentSets).includes(s),
            ),
          )
            ? 'Both guides recommend this'
            : "Each of these is on both guides' lists or is one guide's first choice. Any one of them is fine"
        } for ${name}. You need new pieces anyway, so get the right main stats at the same time. The main stat is the big number at the top of each piece.`,
      };
    }
    case 'mains':
      return {
        action: `Fix the main stats on ${name}'s ${
          step.gear === 'relics' ? 'body and feet relics' : 'sphere and rope'
        }.`,
        hint: [
          ...mainStatLines(m, step.gear),
          ...noteFor(m, step.gear),
          ...(step.gear === 'relics' ? noRushLine(advise(m)) : []),
        ],
        why: `The main stat is the big number at the top of each piece. These are the ones the guides accept for ${name}.`,
      };
    case 'speed': {
      const { min, under, inBattle } = step.target;
      return {
        action: under
          ? `Bring ${name}'s Speed down to under ${under}.`
          : `Raise ${name}'s Speed from ${gear.speed} to ${min}.`,
        hint: [
          under
            ? `It is ${gear.speed} now. Swap out a relic that has Speed as one of its small stats.`
            : 'Look for relics with Speed as a small stat.',
          ...(inBattle ? [BATTLE_NOTE] : []),
        ],
        why: `${
          build.speedWhy ?? 'Speed decides how often a character gets a turn.'
        } ${build.guides
          .filter((g) => !isSilent(g.speed))
          .map((g) => `${g.source.name} says ${speedText(g.speed)}.`)
          .join(' ')}`,
      };
    }
    case 'stat': {
      const { swap, next, better } = step.advice;
      return {
        action: swap
          ? `Get ${name} a ${SLOT[swap.slot]} with ${swap.to}.`
          : `Look for ${next!.stat} on ${name}'s relics.`,
        hint: [
          `${withCone(m)}, this is what the relics need to add:`,
          ...relicLines(step.advice),
          ...(better.length
            ? [
                `A better light cone would also help: ${better[0].lightCone}, ${betterText(better[0])}.`,
              ]
            : []),
        ],
        why: `The character page already counts what the light cone gives. So what is missing from Icy Veins' targets has to come from relics. Update the numbers when you change a relic or the light cone. Damage numbers are estimates from crit alone, without bonuses gained during a fight.`,
      };
    }
    case 'small': {
      const { next } = advise(m);
      return {
        action: 'This team is in good shape.',
        hint: [
          `Only small gains are left. If you want more, look for ${next?.stat ?? agreed.subStats.join(', ')} on ${name}'s relics.`,
        ],
        why: 'Everyone you have on this team passes every check, and meets the stat targets in the guide.',
      };
    }
  }
}

export type Status = 'done' | 'change' | 'ask' | 'none';

/** What one checklist box says. */
export function boxOf(
  m: Member,
  part: Part,
): { status: Status; lines: string[] } {
  const { answers: a, agreed, gear } = m;
  const box = (status: Status, ...lines: string[]) => ({ status, lines });
  switch (part) {
    case 'level':
      if (a.level === undefined) return box('ask', 'What level?');
      return a.level < LEVEL_TARGET
        ? box('change', `${a.level}, raise to ${LEVEL_TARGET}`)
        : box('done', `Level ${a.level}`);
    case 'lightCone':
      if (!a.lightCone || (a.lightCone === 'other' && !a.spareLightCone))
        return box('ask', 'Which light cone?');
      if (hasSpare(m)) return box('change', `Swap to ${a.spareLightCone}`);
      if (a.lightCone !== 'other') return box('done', a.lightCone);
      if (!m.forSale)
        return box('none', 'Keep yours. You own nothing on the lists.');
      return box(
        'change',
        `${
          a.spareLightCone === 'later' || LIGHT_CONES[m.forSale].paid
            ? 'Later'
            : 'Get'
        }: ${m.forSale}, from ${LIGHT_CONES[m.forSale].from}`,
      );
    case 'skills': {
      if (
        a.bonus === undefined ||
        agreed.skills.some((k) => a.skills[k] === undefined)
      )
        return box('ask', 'Skills and bonus abilities');
      if (!a.bonus) return box('change', 'Unlock the bonus abilities');
      const raise = nextRaise(agreed.skills, a.skills);
      return raise.length
        ? box('change', ...raiseLines(m, raise))
        : box('done', 'At the highest level');
    }
    case 'relics': {
      const pieces = (['relics', 'ornaments'] as const).map((p) =>
        gearBox(m, p),
      );
      const status =
        (['change', 'ask'] as const).find((s) =>
          pieces.some((p) => p.status === s),
        ) ?? 'done';
      return box(
        status,
        ...pieces.filter((p) => p.status === status).flatMap((p) => p.lines),
      );
    }
    case 'stats': {
      const target = agreed.speed;
      const { missing, short } = advise(m);
      const noSpeed = !!target && gear.speed === undefined;
      const lines: string[] = [];
      if (target && gear.speed !== undefined)
        lines.push(
          speedOk(target, gear.speed)
            ? `Speed ${gear.speed}`
            : `Speed ${gear.speed}, needs ${target.under ? 'under ' : ''}${target.under ?? target.min}`,
        );
      const slow =
        target && gear.speed !== undefined && !speedOk(target, gear.speed);
      for (const { goal, value } of short)
        lines.push(
          `${goal.stat} ${amount(goal.stat, value)}, needs ${amount(goal.stat, goal.min!)}`,
        );
      if (noSpeed || missing.length)
        return box(
          slow ? 'change' : 'ask',
          ...lines,
          `Fill in ${and([...(noSpeed ? ['Speed'] : []), ...missing])}`,
        );
      if (slow || short.length) return box('change', ...lines);
      return box(
        'done',
        ...lines,
        ...goalsFor(m).map(
          (g) => `${g.stat} ${amount(g.stat, gear.stats![g.stat]!)}`,
        ),
      );
    }
  }
}

function gearBox(
  m: Member,
  part: GearPart,
): { status: Status; lines: string[] } {
  const worn = m.gear[part] ?? {};
  const name = part === 'relics' ? 'Relic' : 'Ornament';
  if (worn.set === false)
    return {
      status: 'change',
      lines: [`Use ${setNames(m, part)}`, ...mainStatLines(m, part)],
    };
  if (worn.set === undefined || worn.mainStats === undefined)
    return { status: 'ask', lines: [`${name} set and main stats`] };
  return worn.mainStats
    ? { status: 'done', lines: [`${name} set and main stats match`] }
    : {
        status: 'change',
        lines: [
          `Right ${name.toLowerCase()} set. Fix the main stats:`,
          ...mainStatLines(m, part),
        ],
      };
}
