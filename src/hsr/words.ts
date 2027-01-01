/** Every sentence the HSR tab says about a step. Plain words, no logic that
 *  changes the ranking. */
import { isSilent } from './compare';
import { CHARACTERS, LIGHT_CONES } from './data';
import {
  hasSpare,
  LEVEL_TARGET,
  nextRaise,
  speedOk,
  type Member,
  type Part,
  type SkillRaise,
  type Step,
} from './rank';
import type { SpeedAdvice, SkillKey, Stat } from './types';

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
  ornaments: 'Ornaments',
  speed: 'Speed',
};

export const and = (items: string[]) =>
  items.length < 3
    ? items.join(' and ')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
const or = (items: Stat[] | string[] | 'any') =>
  items === 'any' ? 'any' : items.join(' or ');

export const nameOf = (m: Member) => CHARACTERS[m.characterKey].name;

export const setNames = (m: Member, part: 'relics' | 'ornaments') =>
  or(part === 'relics' ? m.agreed.relicSets : m.agreed.ornamentSets);

export function mainStatLines(m: Member, part: 'relics' | 'ornaments') {
  const { body, feet, sphere, rope } = m.agreed.mainStats;
  return part === 'relics'
    ? [`Body: ${or(body)}`, `Feet: ${or(feet)}`]
    : [`Sphere: ${or(sphere)}`, `Rope: ${or(rope)}`];
}

export const noteFor = (m: Member, part: Part) =>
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
        why: `${step.lightCone} is on a guide's light cone list for ${name}. The one equipped now is not.`,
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
      const relics = step.part === 'relics';
      return {
        action: `Switch ${name} to ${setNames(m, step.part)}.`,
        hint: [
          relics
            ? 'This is a relic set: head, hands, body and feet. Look for these main stats:'
            : 'This is an ornament set: sphere and rope. Look for these main stats:',
          ...mainStatLines(m, step.part),
          ...noteFor(m, step.part),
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
          step.part === 'relics' ? 'body and feet relics' : 'sphere and rope'
        }.`,
        hint: [...mainStatLines(m, step.part), ...noteFor(m, step.part)],
        why: `The main stat is the big number at the top of each piece. These are the ones both guides accept for ${name}.`,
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
    case 'small':
      return {
        action: 'This team is in good shape.',
        hint: [
          `Only small gains are left. If you want more, look for these smaller stats on ${name}'s relics: ${agreed.subStats.join(', ')}.`,
        ],
        why: 'Everyone you have on this team passes every check. Smaller stats come last.',
      };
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
      if (a.lightCone !== 'other') return box('done', a.lightCone);
      if (hasSpare(a)) return box('change', `Swap to ${a.spareLightCone}`);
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
    case 'relics':
    case 'ornaments': {
      const worn = gear[part] ?? {};
      if (worn.set === false)
        return box(
          'change',
          `Use ${setNames(m, part)}`,
          ...mainStatLines(m, part),
        );
      if (worn.set === undefined || worn.mainStats === undefined)
        return box('ask', 'Set and main stats');
      return worn.mainStats
        ? box('done', setNames(m, part))
        : box(
            'change',
            'Right set. Fix the main stats:',
            ...mainStatLines(m, part),
          );
    }
    case 'speed': {
      const target = agreed.speed;
      if (!target) return box('none', speedAdvice(m));
      if (gear.speed === undefined) return box('ask', 'What Speed?');
      return speedOk(target, gear.speed)
        ? box('done', `${gear.speed}`)
        : box(
            'change',
            `${gear.speed}, needs ${target.under ? 'under ' : ''}${target.under ?? target.min}`,
          );
    }
  }
}
