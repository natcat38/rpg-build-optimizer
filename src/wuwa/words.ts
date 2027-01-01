/** Every sentence the WuWa tab says about a step. Plain words, no logic that
 *  changes the ranking. */
import { agree } from './compare';
import { BUILDS, CHARACTERS, TEAMS } from './data';
import { advise, type Advice, type Gain, type Upgrade } from './gains';
import {
  betterWeapons,
  hasSpare,
  LEVEL_TARGET,
  MAIN_LEVEL_TARGET,
  nextStop,
  SKILL_STOPS,
  type Member,
  type Part,
  type Step,
} from './rank';
import type { MainStats, SkillKey, Source } from './types';

export const SKILL_NAME: Record<SkillKey, string> = {
  basic: 'Basic Attack',
  skill: 'Resonance Skill',
  forte: 'Forte Circuit',
  liberation: 'Resonance Liberation',
  intro: 'Intro Skill',
};

export const PART_NAME: Record<Part, string> = {
  level: 'Level',
  weapon: 'Weapon',
  skills: 'Skills',
  gear: 'Gear',
  stats: 'Stats',
};

const COUNT = ['', 'top skill', 'top two skills', 'top three skills'];
const and = (items: string[]) => items.join(' and ');
const or = (items: string[]) => items.join(' or ') || 'Guides disagree';

export const nameOf = (m: Member) => CHARACTERS[m.characterKey].name;
export const setNames = (m: Member) => or(m.agreed.sets);
/** Who says so: "Both guides rank", or "Prydwen ranks" when there is one. */
const guides = (
  {
    build: {
      guides: [a, b],
    },
  }: Member,
  verb: string,
) => (b ? `Both guides ${verb}` : `${a.source.name} ${verb}s`);

export function mainStatLines({
  cost4,
  second4,
  cost3a = [],
  cost3b = [],
  cost1,
}: MainStats) {
  return [
    `4-cost echo: ${or(cost4)}`,
    ...(second4
      ? [
          `Second 4-cost echo, and no 3-cost: ${or(second4)}`,
          `All three 1-cost echoes: ${or(cost1)}`,
        ]
      : [
          `3-cost echo: ${or(cost3a)}`,
          `Other 3-cost echo: ${or(cost3b)}`,
          `Both 1-cost echoes: ${or(cost1)}`,
        ]),
  ];
}

export const longDate = (iso: string) =>
  new Date(`${iso}T00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export const sourceAge = (s: Source) =>
  s.gameVersion
    ? `written for version ${s.gameVersion}`
    : `updated ${longDate(s.updatedOn)}`;

/** Which box of the checklist a step belongs to. */
export function partOf(step: Step): Part | undefined {
  switch (step.kind) {
    case 'small':
      return undefined;
    case 'level':
      return 'level';
    case 'equip':
    case 'buy':
      return 'weapon';
    case 'skills':
      return 'skills';
    case 'set':
    case 'mains':
      return 'gear';
    case 'ask':
      if (step.part === 'level') return 'level';
      if (step.part === 'skill') return 'skills';
      return step.part === 'set' || step.part === 'mains' ? 'gear' : 'weapon';
  }
}

/** Warns against breaking up a set that another team still needs. */
function otherSets(m: Member): string[] {
  const team = TEAMS.find(({ slots }) =>
    slots
      .flat()
      .some(
        (o) =>
          o.characterKey === m.characterKey &&
          !agree(BUILDS[o.buildId]).sets.some((s) => m.agreed.sets.includes(s)),
      ),
  );
  return team
    ? [`Keep the old echoes too: the ${team.name} needs a different set.`]
    : [];
}

const QUESTION = {
  level: 'level',
  weapon: 'weapon',
  spareWeapon: 'spare weapons',
  set: 'echo set',
  mains: 'echo main stats',
};

export interface Words {
  action: string;
  hint: string[];
  why: string;
}

export function describe(m: Member, step: Step): Words {
  const name = nameOf(m);
  const { agreed, answers } = m;
  switch (step.kind) {
    case 'ask': {
      const what =
        step.part === 'skill'
          ? `${SKILL_NAME[step.skill]} level`
          : QUESTION[step.part];
      return {
        action: `Tell us ${name}'s ${what}.`,
        hint: ['We need this before we can pick the next step.'],
        why: 'We never guess a missing answer, because a wrong guess gives you wrong advice.',
      };
    }
    case 'level':
      return {
        action: `Raise ${name} from level ${answers.level} to ${step.to}.`,
        hint: [],
        why:
          step.to === MAIN_LEVEL_TARGET
            ? `${name} is your main damage dealer, so the last levels are worth it. They cost a lot, which is why everything else came first. This is our own rule of thumb, not from a guide.`
            : `Level comes first because weapon, skills and gear all build on it. Stopping at ${LEVEL_TARGET} is our own rule of thumb, not from a guide.`,
      };
    case 'equip':
      return {
        action: `Give ${name} ${step.weapon}.`,
        hint: ['You already own it, so this is a quick win.'],
        why:
          answers.weapon === 'other'
            ? `${step.weapon} is on a guide's weapon list for ${name}. The one equipped now is not.`
            : `Prydwen scores it above ${answers.weapon} for ${name}, in its own example team.`,
      };
    case 'buy':
      return {
        action: `Get ${step.weapon} for ${name}.`,
        hint: [
          'It comes from the battle pass, which costs real money. Skipping it is fine.',
        ],
        why: `You own nothing on the guides' lists, and this one can be bought. ${name}'s cheaper steps are already done. We can't say yet how much stronger it would make you.`,
      };
    case 'skills':
      return {
        action: `Raise ${name}'s ${
          step.low.length === agreed.skills.length && step.low.length > 1
            ? COUNT[step.low.length]
            : and(step.low.map((k) => SKILL_NAME[k]))
        } to ${step.to}.`,
        hint: step.low.map(
          (k) => `${SKILL_NAME[k]}: ${answers.skills[k]} to ${step.to}`,
        ),
        why: `${guides(m, 'rank')} ${
          agreed.skills.length > 1 ? 'these skills' : 'this skill'
        } highest for ${name}${m.build.label ? ` (${m.build.label})` : ''}. We go up in stops, ${SKILL_STOPS.join(', then ')}. 10 is the highest the game allows. Stopping at 6 and 8 on the way is our own rule of thumb.`,
      };
    case 'set':
      return {
        action: `Switch ${name} to the ${setNames(m)} echo set.`,
        hint: [
          ...(m.build.setNote ? [m.build.setNote] : []),
          ...otherSets(m),
          'Echoes are the gear pieces you equip. Look for these main stats:',
          ...mainStatLines(agreed.mainStats),
        ],
        why: `${guides(m, 'recommend')} this for ${name}. You need new echoes anyway, so get the right main stats at the same time. The main stat is the big number at the top of each echo.`,
      };
    case 'mains':
      return {
        action: `Fix the main stats on ${name}'s echoes.`,
        hint: mainStatLines(agreed.mainStats),
        why: `The main stat is the big number at the top of each echo. ${guides(m, 'pick')} these for ${name}.`,
      };
    case 'small':
      return {
        action: 'This team is in good shape.',
        hint: [
          ...weakWeapon(m),
          `Only small gains are left. Fill in ${name}'s Stats box to see which echo stat gives the most. In general: ${agreed.subStats.join(', ')}.`,
        ],
        why: 'Everyone you have on this team passes the level, weapon, skill and gear checks. Smaller stats come last.',
      };
  }
}

/** Says so when a listed weapon is not the best one. */
export function weakWeapon(m: Member): string[] {
  const [best] = betterWeapons(m);
  return best
    ? [`${nameOf(m)}'s ${m.answers.weapon} works, but ${best} is stronger.`]
    : [];
}

export type Status = 'done' | 'ok' | 'change' | 'ask' | 'none';

export const about = (percent: number) => `about ${Math.round(percent)}%`;

/** The step when every check passes and we know the stats. */
export function describeEcho(m: Member, gain: Gain, best?: Upgrade): Words {
  const name = nameOf(m);
  return {
    action: `Find an echo with more ${gain.stat} for ${name}.`,
    hint: [
      ...(m.build.numbers?.first ? [m.build.numbers.first] : []),
      gain.checked
        ? `One more ${gain.stat} substat is worth ${about(gain.percent)} more damage for ${name}.`
        : `${gain.stat} is the crit substat that helps ${name} most right now.`,
      'Keep the same set and main stat, or you can lose more than you gain.',
      ...(best
        ? [
            `The bigger jump is a weapon: ${best.weapon}${best.checked ? `, ${about(best.percent)} more` : ''}, if you ever get it.`,
          ]
        : []),
    ],
    why: `Everyone passes the level, weapon, skill and gear checks, so what is left is the smaller stats on echoes. We worked this out from ${name}'s own crit stats, the echo set and the team. It is an estimate.`,
  };
}

/** Plain lines for the "what each upgrade is worth" list. */
export function echoLines(a: Extract<Advice, { kind: 'damage' }>): string[] {
  const lines = a.first ? [a.first] : [];
  const subs = a.subs.map(({ stat, percent, checked }, i) =>
    percent < 0.5
      ? `${stat} substat: wasted. You already reach ${Math.round(a.rate)}% CRIT Rate in a fight, and 100% is the most that counts.`
      : checked
        ? `${stat} substat: ${about(percent)} more damage each.`
        : `${stat} substat: ${i ? 'helps, but less' : 'helps most'}.`,
  );
  lines.push(...subs);
  if (a.main4)
    lines.push(
      a.main4.percent >= 0.5
        ? `4-cost echo: a ${a.main4.stat} main stat would be ${a.main4.checked ? `${about(a.main4.percent)} ` : ''}better, if its substats are as good as yours.`
        : `4-cost echo: keep your main stat. ${a.main4.stat} would not be better.`,
    );
  if (a.spareEnergy !== undefined)
    lines.push(
      `Energy Regen: ${Math.round(a.spareEnergy)}% more than you need. When you replace an echo, pick one without it.`,
    );
  if (a.energyTarget !== undefined)
    lines.push(
      `Energy Regen: the guide goes up to ${a.energyTarget}%, and you are under it. Don't swap any away.`,
    );
  return lines;
}

/** What one checklist box says. */
export function boxOf(
  m: Member,
  part: Part,
  team: Member[] = [m],
): { status: Status; lines: string[] } {
  const { answers: a, agreed, gear } = m;
  const box = (status: Status, ...lines: string[]) => ({ status, lines });
  switch (part) {
    case 'stats': {
      const advice = advise(m, team);
      if (!advice) return box('none', 'No estimate for this build yet');
      if (advice.kind === 'ask') return box('ask', 'Crit and Energy Regen');
      const energy = `Energy Regen ${a.energyRegen}%`;
      if (advice.kind === 'support')
        return advice.energy < advice.target
          ? box('change', `${energy}, raise to ${advice.target}%`)
          : box('done', energy);
      return box(
        'done',
        `CRIT Rate ${a.critRate}%`,
        `CRIT DMG ${a.critDmg}%`,
        ...(a.energyRegen === undefined ? [] : [energy]),
      );
    }
    case 'level':
      if (a.level === undefined) return box('ask', 'What level?');
      if (a.level < LEVEL_TARGET)
        return box('change', `${a.level}, raise to ${LEVEL_TARGET}`);
      if (m.main && a.level < MAIN_LEVEL_TARGET)
        return box('change', `${a.level}. Last of all: ${MAIN_LEVEL_TARGET}`);
      return box('done', `Level ${a.level}`);
    case 'weapon': {
      if (!a.weapon || (a.weapon === 'other' && !a.spareWeapon))
        return box('ask', 'Which weapon?');
      if (hasSpare(m)) return box('change', `Swap to ${a.spareWeapon}`);
      const [best] = betterWeapons(m);
      if (best) return box('ok', a.weapon, `Best: ${best}`);
      if (a.weapon !== 'other') return box('done', a.weapon);
      const buy = m.forSale;
      return buy
        ? box('change', `Later: ${buy} (battle pass)`)
        : box('none', 'Keep yours. You own nothing on the lists.');
    }
    case 'skills': {
      if (agreed.skills.some((k) => a.skills[k] === undefined))
        return box('ask', 'Skill levels');
      const stop = nextStop(agreed.skills, a.skills);
      return stop
        ? box(
            'change',
            ...stop.low.map(
              (k) => `${SKILL_NAME[k]}: ${a.skills[k]} to ${stop.to}`,
            ),
          )
        : box('done', 'At the highest level');
    }
    case 'gear':
      if (!agreed.sets.length) return box('none', 'Guides disagree');
      if (gear.set === false)
        return box(
          'change',
          `Use ${setNames(m)}`,
          ...mainStatLines(agreed.mainStats),
        );
      if (gear.set === undefined || gear.mainStats === undefined)
        return box('ask', 'Echo set and main stats');
      if (!gear.mainStats)
        return box(
          'change',
          'Right set. Fix the main stats:',
          ...mainStatLines(agreed.mainStats),
        );
      return box('done', setNames(m));
  }
}
