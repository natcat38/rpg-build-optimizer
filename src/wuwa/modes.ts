/**
 * Which teams to bring to an endgame mode, from the characters a player owns.
 *
 * The season facts are Game8's and go stale: see `docs/runbooks/patch-refresh.md`.
 */
import { CHARACTERS, TEAMS } from './data';
import { firstStep, lineup, slotKey, type Account, type Member } from './rank';
import type { Team } from './types';

interface Fight {
  name: string;
  /** What the boss resists. */
  resists?: string;
  /** Team ids that suit this fight, best first. */
  best: string[];
  note?: string;
}

export interface Mode {
  id: 'wastes' | 'matrix';
  name: string;
  /** YYYY-MM-DD, its last day. */
  endsOn: string;
  /** Game8 pages, by their number in the address. All for version 4.0, read
   *  on 2027-01-01. */
  sources: [name: string, page: number][];
  /** What to do first, or what the rewards need. */
  tips: string[];

  /** Team id -> what to equip. Teams not in here are left out. */
  picks: Record<string, string>;
  fights: Fight[];
  /** Supports who can fight twice. Everyone else fights once. */
  twice: string[];
}

const ECHO = 'The Paean of the Azure Hunt';
const TUNE = 'The Silence Adrift on the Waves';
const STATUS = 'Solacer - Lone Light in the Long Night';
const BASIC_DMG = 'Basic DMG Enhancement';
const TUNE_BREAK = 'Enhancement: Tune Break';
const NEGATIVE = 'Enhancement: Negative Status';

export const MODES: Mode[] = [
  {
    id: 'wastes',
    name: 'Whimpering Wastes',
    endsOn: '2027-01-18',
    sources: [
      ['Game8 teams', 499747],
      ['Game8 rewards', 498614],
    ],
    tips: [
      'Do stages 1 to 11 first. 1 to 6 pay 800 Astrite once, and 7 to 11 pay 625 each season. The last stage, Infinite Torrents, pays 175.',
      'Infinite Torrents adds both halves together, and pays at 3,500, 4,000 and 4,500 points.',
    ],

    picks: {
      sigrika: ECHO,
      hiyuki: STATUS,
      phrolova: ECHO,
      'hsin-unison': "Reveler Captain's Seal",
      'aemeath-rupture': TUNE,
      'hsin-flare': STATUS,
      qingxiao: TUNE,
    },
    fights: [
      { name: 'First half', best: ['sigrika', 'hiyuki', 'phrolova'] },
      {
        name: 'Second half',
        best: ['hsin-unison', 'aemeath-rupture', 'hsin-flare', 'qingxiao'],
      },
    ],
    twice: [],
  },
  {
    id: 'matrix',
    name: 'Endstate Matrix',
    endsOn: '2027-02-02',
    sources: [
      ['Game8 teams', 572519],
      ['Game8 rewards', 572518],
    ],
    tips: [
      'You do not have to finish Singularity Expansion. All its Astrite comes from beating 4 bosses, and 4 teams beating at least one each.',
      'Damage stays for your next team. Teams cannot share weapons or echoes.',
      'Twice each season, give up three unused limited 5-stars to make enemies take 45% more damage.',
    ],

    picks: {
      'hsin-unison': BASIC_DMG,
      sigrika: BASIC_DMG,
      jingran: BASIC_DMG,
      phrolova: BASIC_DMG,
      hiyuki: NEGATIVE,
      'yangyang-xuanling': NEGATIVE,
      'aemeath-burst': NEGATIVE,
      'hsin-flare': NEGATIVE,
      qingxiao: TUNE_BREAK,
      'aemeath-rupture': TUNE_BREAK,
      'luuk-herssen': TUNE_BREAK,
      suoming: TUNE_BREAK,
    },
    fights: [
      {
        name: 'Impermanence Heron',
        resists: 'Havoc',
        best: [],
      },
      {
        name: 'Hyvatia',
        resists: 'Spectro',
        best: ['aemeath-rupture'],
        note: 'Takes double Tune Rupture damage.',
      },
      {
        name: 'Feilian Beringal',
        resists: 'Aero',
        best: ['luuk-herssen'],
        note: 'Each Tune Break adds 12.5% damage, up to four.',
      },
      {
        name: 'Suhsin the Inevitable',
        resists: 'Electro',
        best: ['hsin-unison'],
        note: 'Two Unison Responses remove its resistance and add 30% damage.',
      },
      { name: 'Matrix Mimic', best: [] },
      // Round 2 starts again from the first boss.
      { name: 'Whatever is left', resists: 'Havoc', best: [] },
    ],
    twice: ['the-shorekeeper', 'mornye', 'suisui'],
  },
];

export interface Planned {
  fight: Fight;
  team: Team;
  members: Member[];
}

/** Nothing left but level 90 and better substats. */
export const ready = (m: Member) => {
  const step = firstStep(m);
  return step.kind === 'small' || (step.kind === 'level' && step.to === 90);
};

/** Below level 80, or with a top skill below 8. */
const behind = (m: Member) => {
  const step = firstStep(m);
  return 'to' in step && step.to !== 10 && step.to !== 90;
};

/** Every way to fill a team from who is left, the best first: the player's own
 * pick, then whoever has more fights left, so one-fight characters are free
 *  for other teams, then anyone not far behind, then the guide's order. */
function lineups(
  team: Team,
  account: Account,
  left: Record<string, number>,
): Member[][] {
  let all: Member[][] = [[]];
  team.slots.forEach((slot, i) => {
    const pick = account.swaps?.[slotKey(team.id, i)];
    const options = slot
      .filter((o) => left[o.characterKey] > 0)
      .map((o) => lineup({ ...team, slots: [[o]] }, account)[0])
      .sort(
        (a, b) =>
          Number(b.characterKey === pick) - Number(a.characterKey === pick) ||
          left[b.characterKey] - left[a.characterKey] ||
          Number(behind(a)) - Number(behind(b)),
      );
    all = all.flatMap((members) =>
      options
        .filter((o) => members.every((m) => m.characterKey !== o.characterKey))
        .map((o) => [...members, o]),
    );
  });
  return all;
}

/** One team per fight, as many fights as the player can fill, in order. */
export function planMode(mode: Mode, account: Account): Planned[] {
  const { fights, picks, twice } = mode;
  const candidates = fights.map(({ best, resists }, i) => {
    const wanted = best.flatMap((id) => TEAMS.filter((t) => t.id === id));
    const saved = fights.slice(i + 1).flatMap((f) => f.best);
    // Prydwen's boss tier fills the rest. Teams a later boss wants go last.
    const rank = (t: Team) =>
      (saved.includes(t.id) ? 'z' : '') + (t.tower ?? 'T1');
    const rest = TEAMS.filter(
      (t) =>
        picks[t.id] &&
        !best.includes(t.id) &&
        CHARACTERS[t.slots[0][0].characterKey].element !== resists,
    ).sort((a, b) => rank(a).localeCompare(rank(b)));
    return [...wanted, ...rest];
  });

  const start = Object.fromEntries(
    Object.keys(account.characters).map((k) => [k, twice.includes(k) ? 2 : 1]),
  );
  const failed = new Set<string>();
  /** Fills fights `i` up to `count`, or says it cannot. */
  const fill = (
    i: number,
    count: number,
    left: Record<string, number>,
  ): Planned[] | undefined => {
    if (i === count) return [];
    const state = JSON.stringify([i, count, left]);
    if (failed.has(state)) return undefined;
    for (const team of candidates[i])
      for (const members of lineups(team, account, left)) {
        const after = { ...left };
        for (const m of members) after[m.characterKey]--;
        const rest = fill(i + 1, count, after);
        if (rest) return [{ fight: fights[i], team, members }, ...rest];
      }
    failed.add(state);
    return undefined;
  };
  for (let count = fights.length; count > 0; count--) {
    const plan = fill(0, count, start);
    if (plan) return plan;
  }
  return [];
}

/** Weapons saved on characters in two different teams, and who has them. */
export function sharedWeapons(plan: Planned[]): [string, string[]][] {
  const users: Record<string, string[]> = {};
  for (const { members } of plan)
    for (const { answers, characterKey } of members) {
      const keys = (users[answers.weapon ?? 'other'] ??= []);
      if (!keys.includes(characterKey)) keys.push(characterKey);
    }
  return Object.entries(users).filter(
    ([weapon, keys]) => weapon !== 'other' && keys.length > 1,
  );
}
