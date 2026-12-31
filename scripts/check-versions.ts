/**
 * Compares each game's live version with the data in this repo
 * (`npm run versions:check`, weekly in .github/workflows/version-check.yml).
 *
 * Exit 0: up to date. Exit 2: behind. Exit 1: a source could not be read, which
 * must never look like "up to date".
 */
import genshindb from 'genshin-db';
import data from '../src/game/genshin/data.generated.json';

const newest = (versions: string[]) =>
  versions
    .map((v) => /^(\d+)\.(\d+)/.exec(v)?.[0])
    .filter((v) => v !== undefined)
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .at(-1);

async function get<T>(url: string): Promise<T> {
  const token = process.env.GH_TOKEN;
  const res = await fetch(url, {
    headers:
      token && url.startsWith('https://api.github.com/')
        ? { authorization: `Bearer ${token}` }
        : {},
  });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return (await res.json()) as T;
}

/** Newest version among the characters and weapons genshin-db knows. */
function genshinData(): string | undefined {
  const versions = [
    ...genshindb
      .characters('names', { matchCategories: true })
      .map((n) => genshindb.characters(n)?.version),
    ...genshindb
      .weapons('names', { matchCategories: true })
      .map((n) => genshindb.weapons(n)?.version),
  ];
  return newest(versions.filter((v) => v !== undefined));
}

interface Game {
  name: string;
  live: () => Promise<string | undefined>;
  /** What this repo holds. Empty until the game is added. */
  ours: Record<string, string | undefined>;
}

const GAMES: Game[] = [
  {
    name: 'Genshin',
    live: async () => {
      const commits = await get<{ commit: { message: string } }[]>(
        'https://api.github.com/repos/EnkaNetwork/API-docs/commits?path=store/gi&per_page=50',
      );
      return newest(
        commits.flatMap(
          (c) => /^GI (\d+\.\d+)/.exec(c.commit.message)?.[1] ?? [],
        ),
      );
    },
    ours: { 'game data': genshinData(), 'patch label and guides': data.patch },
  },
  {
    name: 'HSR',
    live: async () =>
      newest([
        (
          await get<{ version: string }>(
            'https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/info.json',
          )
        ).version,
      ]),
    ours: {},
  },
  {
    name: 'WuWa',
    live: async () =>
      newest(
        (
          await get<{ name: string }[]>(
            'https://api.github.com/repos/Arikatsu/WutheringWaves_Data/branches?per_page=100',
          )
        ).map((b) => b.name),
      ),
    ours: {},
  },
];

let behind = false;
for (const game of GAMES) {
  const live = await game.live();
  if (!live) throw new Error(`${game.name}: no version found at the source`);
  console.log(`${game.name}: live ${live}`);
  if (Object.keys(game.ours).length === 0) console.log('  not in the app yet');
  for (const [what, version] of Object.entries(game.ours)) {
    if (!version) throw new Error(`${game.name}: cannot read our ${what}`);
    const old = version !== live && newest([version, live]) === live;
    behind ||= old;
    console.log(`  ${what}: ${version}${old ? '  BEHIND' : ''}`);
  }
}
if (behind) process.exitCode = 2;
