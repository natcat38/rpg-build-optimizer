/**
 * Which teams to bring to an endgame mode, from the characters a player owns.
 *
 * The season facts go stale: see `docs/runbooks/patch-refresh.md`.
 */
import { CHARACTERS, TEAMS } from './data';
import { lineup, type Account, type Member } from './rank';
import type { ModeKey, Path, Source, Team } from './types';

export type Element =
  'Physical' | 'Fire' | 'Ice' | 'Lightning' | 'Wind' | 'Quantum' | 'Imaginary';

export interface Fight {
  name: string;
  boss: string;
  /** Elements the guide says to bring. */
  weak: Element[];
  /** Main damage dealers the guide names for this fight, best first. Only ones
   *  with a team in `TEAMS`. */
  best: string[];
  /** Main damage dealers on this Path are a bad idea here. */
  avoid?: Path;
  note?: string;
  /** The harder third fight. The normal reward does not need it. */
  starward?: true;
  /** Takes characters who already fought. */
  reuse?: true;
}

export interface ModePlan {
  /** YYYY-MM-DD. From then on the plan is out of date. */
  endsOn: string;
  source: Source;
  /** What the rewards need. */
  tips: string[];
  fights: Fight[];
}

const GUIDE = (page: string, updatedOn = '2027-01-01'): Source => ({
  name: 'GachaFans',
  url: `https://gachafans.com/hsr/guides/${page}-guide`,
  checkedOn: '2027-01-02',
  updatedOn,
});

const STARWARD =
  'Starward is a harder third fight for a third team. It adds 100 Stellar Jade, so leave it for last.';

/** Bosses and elements also match hsr-build.com/best-teams, read 2027-01-02. */
export const MODE_PLANS: Record<ModeKey, ModePlan> = {
  moc: {
    endsOn: '2027-01-25',
    source: GUIDE('memory-of-chaos'),
    tips: [
      'These teams are for Stage 12. For all its stars, finish with 20 of the 30 cycles left and nobody knocked out. Both halves share the cycles.',
      'Nobody can fight twice, and teams cannot share light cones or relics.',
      STARWARD,
      'This season, Basic ATK deals 50% more damage.',
    ],
    fights: [
      {
        name: 'First half',
        boss: 'Swarm Nightmare',
        weak: ['Physical', 'Fire'],
        best: ['firefly'],
      },
      {
        name: 'Second half',
        boss: 'The Giver and Lance of Fury',
        weak: ['Ice', 'Lightning'],
        best: ['ellen'],
      },
      {
        name: 'Starward',
        boss: 'King Pom-Pom',
        weak: ['Fire', 'Imaginary'],
        best: ['silver-wolf-lv-999', 'dan-heng-imbibitor-lunae'],
        starward: true,
      },
    ],
  },
  pf: {
    endsOn: '2027-01-11',
    source: GUIDE('pure-fiction'),
    tips: [
      'These teams are for Stage 4. For all its stars, score 60,000 points across both halves.',
      'Nobody can fight twice.',
      STARWARD,
    ],
    fights: [
      {
        name: 'First half',
        boss: 'Gepard and Aurumaton Spectral Envoy',
        weak: ['Physical', 'Lightning'],
        best: ['evanescia', 'phainon'],
      },
      {
        name: 'Second half',
        boss: 'Cocolia and Moonlit Pegasus',
        weak: ['Fire', 'Quantum'],
        best: ['himeko-nova', 'castorice', 'archer', 'aventurine-waveflair'],
      },
      {
        name: 'Starward',
        boss: 'Illwish Archlotus and Noontide Gryphon',
        weak: ['Physical', 'Imaginary'],
        best: ['silver-wolf-lv-999', 'dan-heng-imbibitor-lunae', 'mydei'],
        starward: true,
      },
    ],
  },
  as: {
    endsOn: '2027-02-08',
    source: GUIDE('apocalyptic-shadow', '2026-12-28'),
    tips: [
      'These teams are for Difficulty 4. For all its stars, score 6,600 points across both bosses.',
      'Each boss needs its own team.',
      STARWARD,
    ],
    fights: [
      {
        name: 'First boss',
        boss: 'The Ravaged Unconquerable',
        weak: ['Fire', 'Ice', 'Lightning', 'Quantum'],
        best: ['archer', 'castorice'],
      },
      {
        name: 'Second boss',
        boss: 'Unwaning Ageless Immortal',
        weak: ['Physical', 'Fire', 'Ice', 'Quantum'],
        best: ['ellen', 'himeko-nova'],
      },
      {
        name: 'Starward',
        boss: 'Super Idol: Center of Attention',
        weak: ['Physical', 'Fire', 'Quantum', 'Imaginary'],
        best: ['silver-wolf-lv-999', 'firefly'],
        starward: true,
      },
    ],
  },
  aa: {
    endsOn: '2027-02-01',
    source: GUIDE('anomaly-arbitration'),
    tips: [
      'Beat the three Knights first, in any order. The King is far stronger until all three are down.',
      'The Knights need 12 different characters, who cannot share light cones or relics. The King takes anyone, even a team that already won.',
      'Taking a relic or light cone from a team that beat a Knight resets that fight.',
    ],
    fights: [
      {
        name: 'Knight 1',
        boss: 'Stellaron Hunter: Sam',
        weak: ['Quantum', 'Lightning'],
        best: ['archer', 'castorice'],
        note: 'Your team loses HP every turn, so bring a healer.',
      },
      {
        name: 'Knight 2',
        boss: 'Furiae Praetor and Malefic Ape',
        weak: ['Ice'],
        best: ['ellen', 'firefly'],
        avoid: 'Remembrance',
        note: 'It punishes pets, called memosprites in the game.',
      },
      {
        name: 'Knight 3',
        boss: 'Illwish Archlotus',
        weak: ['Physical', 'Imaginary'],
        best: ['evanescia', 'silver-wolf-lv-999', 'dan-heng-imbibitor-lunae'],
      },
      {
        name: 'King',
        boss: 'Divine Skull of Indulgence',
        weak: ['Physical', 'Quantum', 'Imaginary'],
        best: ['evanescia', 'silver-wolf-lv-999', 'dan-heng-imbibitor-lunae'],
        reuse: true,
      },
    ],
  },
};

/** Why a team got a fight. */
export type Reason = 'guide' | 'element' | 'popular';

interface Pick {
  team: Team;
  members: Member[];
  reason: Reason;
}

export interface Planned {
  fight: Fight;
  /** Missing when nobody is left for this fight. */
  pick?: Pick;
}

/** Main damage dealers only. */
export const ELEMENT: Record<string, Element> = {
  'silver-wolf-lv-999': 'Imaginary',
  castorice: 'Quantum',
  evanescia: 'Physical',
  firefly: 'Fire',
  archer: 'Quantum',
  'himeko-nova': 'Fire',
  acheron: 'Lightning',
  hysilens: 'Physical',
  evernight: 'Ice',
  saber: 'Wind',
  ellen: 'Ice',
  'dan-heng-imbibitor-lunae': 'Imaginary',
  mydei: 'Imaginary',
  phainon: 'Physical',
  'aventurine-waveflair': 'Quantum',
  'the-herta': 'Ice',
  anaxa: 'Wind',
  aglaea: 'Lightning',
  feixiao: 'Wind',
  'jing-yuan': 'Lightning',
  boothill: 'Physical',
  rappa: 'Imaginary',
  'dr-ratio': 'Imaginary',
  seele: 'Quantum',
  argenti: 'Physical',
  ashveil: 'Lightning',
  arlan: 'Lightning',
  'trailblazer-destruction': 'Physical',
  clara: 'Physical',
  'dan-heng': 'Wind',
  yanqing: 'Ice',
  hook: 'Fire',
  kafka: 'Lightning',
  misha: 'Ice',
  qingque: 'Quantum',
  sushang: 'Physical',
  xueyi: 'Quantum',
  'rin-tohsaka': 'Quantum',
};

/** The Trailblazer is one character, whatever the Path, and so is March 7th. */
export const person = (characterKey: string) =>
  characterKey.replace(/^(trailblazer|march-7th)-.+/, '$1');

const FIT: Record<Reason, number> = { guide: 30, element: 10, popular: 0 };

/**
 * The best split of the player's full teams over the fights. In order: fill
 * every fight the normal reward needs, prefer who the guide names, then a
 * matching element, then fill Starward, then the most used team.
 */
export function planMode(key: ModeKey, account: Account): Planned[] {
  const { fights } = MODE_PLANS[key];
  const full = TEAMS.map((team) => ({
    team,
    members: lineup(team, account),
  })).filter(({ members }) => members.every((m) => m.owned));

  const options = fights.map((fight) => {
    const all = full.map(({ team, members }) => {
      const [main] = members;
      const named = fight.best.indexOf(main.characterKey);
      const reason: Reason =
        named >= 0
          ? 'guide'
          : fight.weak.includes(ELEMENT[main.characterKey])
            ? 'element'
            : 'popular';
      const score =
        FIT[reason] -
        Math.max(named, 0) -
        (CHARACTERS[main.characterKey].path === fight.avoid ? 20 : 0) +
        (team.usage[key] ?? 0) / 100;
      return {
        pick: { team, members, reason },
        people: members.map((m) => person(m.characterKey)),
        value: fight.starward ? 5 + score / 100 : 1000 + score,
      };
    });
    // Blocks nobody, so only its best team matters.
    return fight.reuse
      ? all.sort((a, b) => b.value - a.value).slice(0, 1)
      : all;
  });

  let best: { value: number; picks: (Pick | undefined)[] } = {
    value: -1,
    picks: [],
  };
  const walk = (
    i: number,
    used: string[],
    value: number,
    picks: (Pick | undefined)[],
  ) => {
    if (i === fights.length) {
      if (value > best.value) best = { value, picks };
      return;
    }
    for (const o of options[i])
      if (fights[i].reuse || !o.people.some((p) => used.includes(p)))
        walk(
          i + 1,
          fights[i].reuse ? used : [...used, ...o.people],
          value + o.value,
          [...picks, o.pick],
        );
    walk(i + 1, used, value, [...picks, undefined]);
  };
  walk(0, [], 0, []);
  return fights.map((fight, i) => ({ fight, pick: best.picks[i] }));
}
