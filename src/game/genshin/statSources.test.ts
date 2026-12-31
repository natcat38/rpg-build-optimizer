/**
 * Checks every stat that goes INTO the damage formula against something outside
 * this repo's code: genshin-db read directly, or published values (URL beside
 * each fixture). CI's `build:data` diff only proves data.generated.json matches
 * the build script; it cannot tell that the script is wrong.
 *
 * "KNOWN MISMATCH" tests pin a value the app gets wrong today, next to the value
 * it should be. Fixing the runtime code fails them: delete the pin then.
 *
 * NONE FOUND (not invented, not checked):
 * - A published in-game character sheet for any character + weapon with no
 *   artifacts. The totals below are composed from published character and weapon
 *   values with KQM's published ATK/HP/DEF formula.
 * - A second source for the 4★ DEF% +0 value: KQM prints 7.0 for DEF% and 7.9
 *   for Physical DMG; genshin-optimizer has 7.9 for both, used here.
 */
import { createRequire } from 'node:module';
import { describe, it, expect } from 'vitest';
import { genshinAdapter } from './adapter';
import type { Snapshot } from './snapshot';
import rawData from './data.generated.json';
import { BUILD_LEVELS } from '../types';
import type { Artifact, BuildLevel, StatKey, StatVec } from '../types';
import { buildContext } from '../../optimizer/context';
import { totals } from '../../optimizer/score';
import { effectiveStat } from '../../damage/formula';

const data = rawData as unknown as Snapshot;

interface DbStats {
  ascension: number;
  hp?: number;
  attack: number;
  defense?: number;
  specialized: number;
}

interface DbEntry {
  name: string;
  elementText: string;
  weaponText: string;
  substatText?: string;
  mainStatText?: string;
  effect2Pc?: string;
  stats(level: number): DbStats | undefined;
}

type DbFolder = (
  name: string,
  opts?: { matchCategories: boolean },
) => DbEntry & string[];

const db = createRequire(import.meta.url)('genshin-db') as Record<
  'characters' | 'weapons' | 'artifacts',
  DbFolder
>;

function dbAll(folder: DbFolder): DbEntry[] {
  return folder('names', { matchCategories: true }).map((n) => folder(n));
}

/** genshin-db stat label → [app stat key, unit scale]. genshin-db gives
 *  percentages as fractions and Elemental Mastery as points. */
const DB_STAT: Record<string, [StatKey, number]> = {
  HP: ['hp_pct', 100],
  ATK: ['atk_pct', 100],
  DEF: ['def_pct', 100],
  'CRIT Rate': ['crit_rate', 100],
  'CRIT DMG': ['crit_dmg', 100],
  'Energy Recharge': ['er_pct', 100],
  'Elemental Mastery': ['em', 1],
  'Healing Bonus': ['healing', 100],
  'Physical DMG Bonus': ['physical_dmg', 100],
  'Pyro DMG Bonus': ['elemental_dmg', 100],
  'Hydro DMG Bonus': ['elemental_dmg', 100],
  'Electro DMG Bonus': ['elemental_dmg', 100],
  'Cryo DMG Bonus': ['elemental_dmg', 100],
  'Anemo DMG Bonus': ['elemental_dmg', 100],
  'Geo DMG Bonus': ['elemental_dmg', 100],
  'Dendro DMG Bonus': ['elemental_dmg', 100],
};

/** Level L in the app means "L, before ascending past it" (80 = 80/80). */
const PHASE_AT: Record<BuildLevel, number> = {
  1: 0,
  20: 0,
  40: 1,
  50: 2,
  60: 3,
  70: 4,
  80: 5,
  90: 6,
};

/** Stored values are rounded to 2 decimals. */
const ROUNDING = 0.0051;

function differences(
  label: string,
  app: Record<string, number>,
  want: Record<string, number>,
): string[] {
  const keys = new Set([...Object.keys(app), ...Object.keys(want)]);
  return [...keys]
    .filter((k) => !(Math.abs((app[k] ?? NaN) - (want[k] ?? NaN)) <= ROUNDING))
    .map((k) => `${label} ${k}: app ${app[k]}, genshin-db ${want[k]}`);
}

describe('generated base stats against genshin-db', () => {
  const characters = dbAll(db.characters);
  const weapons = dbAll(db.weapons);

  it('drops only the Traveler and Manekin entries', () => {
    const have = new Set(data.characters.map((c) => c.name));
    expect(
      characters.map((c) => c.name).filter((n) => !have.has(n)),
    ).toStrictEqual(['Aether', 'Lumine', 'Manekin', 'Manekina']);
    const haveWeapons = new Set(data.weapons.map((w) => w.name));
    expect(
      weapons.map((w) => w.name).filter((n) => !haveWeapons.has(n)),
    ).toStrictEqual([]);
  });

  it('character HP/ATK/DEF, ascension stat, units and ascension phase', () => {
    const wrong: string[] = [];
    for (const row of data.characters) {
      const c = characters.find((x) => x.name === row.name)!;
      expect(row.element, row.name).toBe(c.elementText.toLowerCase());
      expect(row.weaponType, row.name).toBe(c.weaponText.toLowerCase());
      const [key, scale] = DB_STAT[c.substatText!];
      for (const level of BUILD_LEVELS) {
        const s = c.stats(level)!;
        expect(s.ascension, `${row.name} ${level}`).toBe(PHASE_AT[level]);
        const want: Record<string, number> = {
          hp: s.hp!,
          atk: s.attack,
          def: s.defense!,
          [key]: s.specialized * scale,
        };
        wrong.push(
          ...differences(
            `${row.name} ${level}`,
            row.baseByLevel[String(level)],
            want,
          ),
        );
      }
    }
    expect(wrong).toStrictEqual([]);
  });

  it('weapon base ATK, secondary stat, units and ascension phase', () => {
    const wrong: string[] = [];
    for (const row of data.weapons) {
      const w = weapons.find((x) => x.name === row.name)!;
      const secondary = w.mainStatText ? DB_STAT[w.mainStatText] : undefined;
      // 1★ and 2★ weapons stop at level 70.
      const levels = BUILD_LEVELS.filter((l) => row.rarity > 2 || l <= 70);
      expect(Object.keys(row.byLevel), row.name).toStrictEqual(
        levels.map(String),
      );
      for (const level of levels) {
        const s = w.stats(level)!;
        expect(s.ascension, `${row.name} ${level}`).toBe(PHASE_AT[level]);
        const want: Record<string, number> = { atk: s.attack };
        if (secondary) want[secondary[0]] = s.specialized * secondary[1];
        wrong.push(
          ...differences(
            `${row.name} ${level}`,
            row.byLevel[String(level)],
            want,
          ),
        );
      }
    }
    expect(wrong).toStrictEqual([]);
  });

  it('an elemental DMG ascension stat is always the own element', () => {
    for (const c of characters) {
      const match =
        /^(Pyro|Hydro|Electro|Cryo|Anemo|Geo|Dendro) DMG Bonus$/.exec(
          c.substatText ?? '',
        );
      if (match) expect(match[1], c.name).toBe(c.elementText);
    }
  });
});

describe('universal baselines', () => {
  // ER: https://nerdschalk.com/genshin-impact-energy-recharge/
  // CRIT: https://library.keqingmains.com/combat-mechanics/damage/damage-formula
  const BASE = { er_pct: 100, crit_rate: 5, crit_dmg: 50 };
  // ATK% secondary only, so it adds nothing to the three stats under test.
  const WEAPON = "amos'_bow";
  const ascension = new Map(
    dbAll(db.characters).map((c) => [c.name, c.substatText]),
  );
  const at1 = (key: string) => genshinAdapter.baseStats(key, WEAPON, 1);

  it('every character has 100% ER before ascension bonuses', () => {
    for (const c of data.characters)
      expect(at1(c.key).er_pct, c.name).toBe(BASE.er_pct);
  });

  it.each([
    ['CRIT Rate', 'crit_rate'],
    ['CRIT DMG', 'crit_dmg'],
  ] as const)(
    '%s-ascension characters carry the base %s exactly once',
    (label, key) => {
      const own = data.characters.filter(
        (c) => ascension.get(c.name) === label,
      );
      expect(own.length).toBeGreaterThan(0);
      for (const c of own) expect(at1(c.key)[key], c.name).toBe(BASE[key]);
    },
  );

  it.each([
    ['CRIT Rate', 'crit_rate'],
    ['CRIT DMG', 'crit_dmg'],
  ] as const)(
    'KNOWN MISMATCH: characters without a %s ascension have no base %s',
    (label, key) => {
      const others = data.characters.filter(
        (c) => ascension.get(c.name) !== label,
      );
      expect(others.length).toBeGreaterThan(0);
      // Should be BASE[key] (5 or 50). The app has nothing at all.
      for (const c of others) expect(at1(c.key)[key], c.name).toBeUndefined();
    },
  );
});

/** What the formula reads with no artifacts equipped. */
function sheet(characterKey: string, weaponKey: string, level: BuildLevel) {
  const ctx = buildContext({
    characterKey,
    weaponKey,
    buildLevel: level,
    constraints: {},
    objective: 'crit_value',
  });
  const t = totals(ctx, []);
  return {
    hp: effectiveStat(ctx.base, t, 'hp'),
    atk: effectiveStat(ctx.base, t, 'atk'),
    def: effectiveStat(ctx.base, t, 'def'),
    em: t.em ?? 0,
    er_pct: t.er_pct ?? 0,
    crit_rate: t.crit_rate ?? 0,
    crit_dmg: t.crit_dmg ?? 0,
  };
}

interface SheetCase {
  name: string;
  character: string;
  weapon: string;
  level: BuildLevel;
  /** From the published values cited on each case. */
  published: ReturnType<typeof sheet>;
  /** KNOWN MISMATCH: what the app has instead. */
  app?: Partial<ReturnType<typeof sheet>>;
}

const SHEETS: SheetCase[] = [
  {
    // ATK scaler. https://genshinimpact.wiki.fextralife.com/Ganyu
    //   9797 HP, 335 ATK, 630 DEF, 38.4% ascension CRIT DMG
    // https://genshinlab.com/weapon/amos-bow/  608 ATK, 49.6% ATK
    name: "Ganyu + Amos' Bow (ATK)",
    character: 'ganyu',
    weapon: "amos'_bow",
    level: 90,
    published: {
      hp: 9797,
      atk: (335 + 608) * 1.496,
      def: 630,
      em: 0,
      er_pct: 100,
      crit_rate: 5,
      crit_dmg: 88.4,
    },
    app: { crit_rate: 0 },
  },
  {
    // Same pair at 80/80. https://genshinimpact.wiki.fextralife.com/Ganyu
    //   8643 HP, 295 ATK, 556 DEF, 28.8% ascension CRIT DMG
    // https://genshinlab.com/weapon/amos-bow/  532 ATK, 45.3% ATK
    name: "Ganyu + Amos' Bow at 80/80",
    character: 'ganyu',
    weapon: "amos'_bow",
    level: 80,
    published: {
      hp: 8643,
      atk: (295 + 532) * 1.453,
      def: 556,
      em: 0,
      er_pct: 100,
      crit_rate: 5,
      crit_dmg: 78.8,
    },
    app: { crit_rate: 0 },
  },
  {
    // HP scaler. https://genshinimpact.wiki.fextralife.com/Neuvillette  14695 HP, 208 ATK, 576 DEF, +38.4% CD
    // https://genshinlab.com/weapon/prototype-amber/  510 ATK, 41.3% HP
    name: 'Neuvillette + Prototype Amber (HP)',
    character: 'neuvillette',
    weapon: 'prototype_amber',
    level: 90,
    published: {
      hp: 14695 * 1.413,
      atk: 208 + 510,
      def: 576,
      em: 0,
      er_pct: 100,
      crit_rate: 5,
      crit_dmg: 88.4,
    },
    app: { crit_rate: 0 },
  },
  {
    // EM scaler. https://genshinimpact.wiki.fextralife.com/Nahida  10360 HP, 299 ATK, 630 DEF, 115 EM
    // https://genshinbuild.com/en/weapons/sacrificial-fragments  454 ATK, 221 EM
    name: 'Nahida + Sacrificial Fragments (EM)',
    character: 'nahida',
    weapon: 'sacrificial_fragments',
    level: 90,
    published: {
      hp: 10360,
      atk: 299 + 454,
      def: 630,
      em: 115 + 221,
      er_pct: 100,
      crit_rate: 5,
      crit_dmg: 50,
    },
    app: { crit_rate: 0, crit_dmg: 0 },
  },
  {
    // DEF scaler. https://genshinimpact.wiki.fextralife.com/Noelle  12071 HP, 191 ATK, 799 DEF, 30% DEF
    // https://genshinimpact.wiki.fextralife.com/Whiteblind  510 ATK, 51.7% DEF
    name: 'Noelle + Whiteblind (DEF)',
    character: 'noelle',
    weapon: 'whiteblind',
    level: 90,
    published: {
      hp: 12071,
      atk: 191 + 510,
      def: 799 * (1 + 0.3 + 0.517),
      em: 0,
      er_pct: 100,
      crit_rate: 5,
      crit_dmg: 50,
    },
    app: { crit_rate: 0, crit_dmg: 0 },
  },
];

/** Slack for published values being rounded for display: 41.3% for 41.35%
 *  moves Neuvillette's HP by 7. */
const DISPLAY_SLACK: ReturnType<typeof sheet> = {
  hp: 8,
  atk: 1.5,
  def: 1.5,
  em: 1,
  er_pct: 0.06,
  crit_rate: 0.06,
  crit_dmg: 0.06,
};

describe('character + weapon totals with no artifacts', () => {
  it.each(SHEETS)('$name', ({ character, weapon, level, published, app }) => {
    const got = sheet(character, weapon, level);
    for (const k of Object.keys(published) as (keyof typeof published)[]) {
      const want = app?.[k] ?? published[k];
      expect(
        Math.abs(got[k] - want),
        `${k}: app ${got[k]}, expected ${want}`,
      ).toBeLessThanOrEqual(DISPLAY_SLACK[k]);
    }
  });

  it('KNOWN MISMATCH: a 1★/2★ weapon adds nothing at level 80 and 90', () => {
    // https://zilliongamer.com/genshin-impact/c/weapons/dull-blade-stats-passive-ranks-ascension
    // Dull Blade tops out at level 70 with 185 ATK; a level-90 wielder keeps it.
    const bennett = db.characters('Bennett');
    const atk = (level: BuildLevel) =>
      genshinAdapter.baseStats('bennett', 'dull_blade', level).atk!;
    expect(atk(70) - bennett.stats(70)!.attack).toBeCloseTo(185, 0);
    for (const level of [80, 90] as const)
      // Should be 185. The app drops the whole weapon.
      expect(atk(level) - bennett.stats(level)!.attack).toBeCloseTo(0, 1);
  });
});

// Every level, +0 to max, from the datamined table in
// https://github.com/frzyc/genshin-optimizer/blob/master/libs/gi/stats/Data/Artifacts/artifact_main.json
// Endpoints agree with https://keqingmains.com/misc/artifacts/ (4★ max is +16).
// prettier-ignore
function publishedMainStats(): Record<4 | 5, Record<string, number[]>> {
  const pct4 = [6.3, 8.1, 9.9, 11.6, 13.4, 15.2, 17, 18.8, 20.6, 22.3, 24.1, 25.9, 27.7, 29.5, 31.3, 33, 34.8];
  const def4 = [7.9, 10.1, 12.3, 14.6, 16.8, 19, 21.2, 23.5, 25.7, 27.9, 30.2, 32.4, 34.6, 36.8, 39.1, 41.3, 43.5];
  const pct5 = [7, 9, 11, 12.9, 14.9, 16.9, 18.9, 20.9, 22.8, 24.8, 26.8, 28.8, 30.8, 32.8, 34.7, 36.7, 38.7, 40.7, 42.7, 44.6, 46.6];
  const def5 = [8.7, 11.2, 13.7, 16.2, 18.6, 21.1, 23.6, 26.1, 28.6, 31, 33.5, 36, 38.5, 40.9, 43.4, 45.9, 48.4, 50.8, 53.3, 55.8, 58.3];
  return {
    4: {
      hp: [645, 828, 1011, 1194, 1377, 1559, 1742, 1925, 2108, 2291, 2474, 2657, 2839, 3022, 3205, 3388, 3571],
      atk: [42, 54, 66, 78, 90, 102, 113, 125, 137, 149, 161, 173, 185, 197, 209, 221, 232],
      hp_pct: pct4, atk_pct: pct4, elemental_dmg: pct4, def_pct: def4, physical_dmg: def4,
      em: [25.2, 32.3, 39.4, 46.6, 53.7, 60.8, 68, 75.1, 82.2, 89.4, 96.5, 103.6, 110.8, 117.9, 125, 132.2, 139.3],
      er_pct: [7, 9, 11, 12.9, 14.9, 16.9, 18.9, 20.9, 22.8, 24.8, 26.8, 28.8, 30.8, 32.8, 34.7, 36.7, 38.7],
      crit_rate: [4.2, 5.4, 6.6, 7.8, 9, 10.1, 11.3, 12.5, 13.7, 14.9, 16.1, 17.3, 18.5, 19.7, 20.8, 22, 23.2],
      crit_dmg: [8.4, 10.8, 13.1, 15.5, 17.9, 20.3, 22.7, 25, 27.4, 29.8, 32.2, 34.5, 36.9, 39.3, 41.7, 44.1, 46.4],
      healing: [4.8, 6.2, 7.6, 9, 10.3, 11.7, 13.1, 14.4, 15.8, 17.2, 18.6, 19.9, 21.3, 22.7, 24, 25.4, 26.8],
    },
    5: {
      hp: [717, 920, 1123, 1326, 1530, 1733, 1936, 2139, 2342, 2545, 2749, 2952, 3155, 3358, 3561, 3764, 3967, 4171, 4374, 4577, 4780],
      atk: [47, 60, 73, 86, 100, 113, 126, 139, 152, 166, 179, 192, 205, 219, 232, 245, 258, 272, 285, 298, 311],
      hp_pct: pct5, atk_pct: pct5, elemental_dmg: pct5, def_pct: def5, physical_dmg: def5,
      em: [28, 35.9, 43.8, 51.8, 59.7, 67.6, 75.5, 83.5, 91.4, 99.3, 107.2, 115.2, 123.1, 131, 138.9, 146.9, 154.8, 162.7, 170.6, 178.6, 186.5],
      er_pct: [7.8, 10, 12.2, 14.4, 16.6, 18.8, 21, 23.2, 25.4, 27.6, 29.8, 32, 34.2, 36.4, 38.6, 40.8, 43, 45.2, 47.4, 49.6, 51.8],
      crit_rate: [4.7, 6, 7.3, 8.6, 9.9, 11.3, 12.6, 13.9, 15.2, 16.6, 17.9, 19.2, 20.5, 21.8, 23.2, 24.5, 25.8, 27.1, 28.4, 29.8, 31.1],
      crit_dmg: [9.3, 12, 14.6, 17.3, 19.9, 22.5, 25.2, 27.8, 30.5, 33.1, 35.7, 38.4, 41, 43.7, 46.3, 49, 51.6, 54.2, 56.9, 59.5, 62.2],
      healing: [5.4, 6.9, 8.4, 10, 11.5, 13, 14.5, 16.1, 17.6, 19.1, 20.6, 22.1, 23.7, 25.2, 26.7, 28.2, 29.8, 31.3, 32.8, 34.3, 35.9],
    },
  };
}

const FLAT: readonly string[] = ['hp', 'atk', 'em'];

describe('artifact main stat values (hand-typed in build-dataset.ts)', () => {
  const published = publishedMainStats();
  const mains = Object.keys(published[5]) as StatKey[];

  it('5★: +0 and +20 are exact, levels between within one display step', () => {
    const wrong: string[] = [];
    for (const stat of mains) {
      published[5][stat].forEach((want, level) => {
        // Pinned separately below.
        if (stat === 'em' && level === 20) return;
        const app = genshinAdapter.mainStatValue(stat, 5, level);
        const slack =
          level === 0 || level === 20 ? 0 : FLAT.includes(stat) ? 1 : 0.1;
        if (!(Math.abs(app - want) <= slack + 1e-9))
          wrong.push(`${stat} +${level}: app ${app}, published ${want}`);
      });
    }
    expect(wrong).toStrictEqual([]);
  });

  it('KNOWN MISMATCH: 5★ EM at +20 is the rounded display value', () => {
    // Published 186.5; the game shows it as 187.
    expect(genshinAdapter.mainStatValue('em', 5, 20)).toBe(187);
  });

  // The app's 4★ table starts from the 3★ values and only reaches the 4★
  // maximum at +20, a level a 4★ artifact cannot reach.
  // [app at +0, app at +16 (max)]
  const APP_4STAR: Record<string, [number, number]> = {
    hp: [430, 2942.8],
    atk: [28, 191.2],
    hp_pct: [5.2, 28.88],
    atk_pct: [5.2, 28.88],
    def_pct: [6.6, 36.28],
    em: [21, 116.2],
    er_pct: [5.8, 32.12],
    crit_rate: [3.5, 19.26],
    crit_dmg: [7, 38.68],
    elemental_dmg: [5.2, 28.88],
    physical_dmg: [6.6, 36.28],
    healing: [4.1, 22.26],
  };

  it.each(mains)('KNOWN MISMATCH: 4★ %s is too low at +0 and +16', (stat) => {
    const got = [0, 16].map((l) => genshinAdapter.mainStatValue(stat, 4, l));
    expect(got).toStrictEqual(APP_4STAR[stat]);
    expect(got[0]).toBeLessThan(published[4][stat][0]);
    expect(got[1]).toBeLessThan(published[4][stat][16]);
  });
});

/** What each 2-piece description is worth as an always-on stat. `{}` is a bonus
 *  that is restricted to a hit type, a RES, or not damage at all. Keyed by
 *  genshin-db's text without the trailing full stop, so new or reworded text
 *  fails until someone reads it. */
const TWO_PIECE: Record<string, StatVec> = {
  'ATK +18%': { atk_pct: 18 },
  'HP +20%': { hp_pct: 20 },
  'DEF +30%': { def_pct: 30 },
  'DEF increased by 100': { def: 100 },
  'Max HP increased by 1,000': { hp: 1000 },
  'CRIT Rate +12%': { crit_rate: 12 },
  'Energy Recharge +20%': { er_pct: 20 },
  'Increases Elemental Mastery by 80': { em: 80 },
  'Character Healing Effectiveness +15%': { healing: 15 },
  'Healing Bonus +15%': { healing: 15 },
  'Physical DMG +25%': { physical_dmg: 25 },
  'Physical DMG is increased by 25%': { physical_dmg: 25 },
  'Pyro DMG Bonus +15%': { elemental_dmg: 15 },
  'Hydro DMG Bonus +15%': { elemental_dmg: 15 },
  'Electro DMG Bonus +15%': { elemental_dmg: 15 },
  'Cryo DMG Bonus +15%': { elemental_dmg: 15 },
  'Anemo DMG Bonus +15%': { elemental_dmg: 15 },
  'Dendro DMG Bonus +15%': { elemental_dmg: 15 },
  'Gain a 15% Geo DMG Bonus': { elemental_dmg: 15 },
  'Increases Elemental Skill DMG by 20%': {},
  'Elemental Burst DMG +20%': {},
  'Normal and Charged Attack DMG +15%': {},
  'Plunging Attack DMG increased by 25%': {},
  'Pyro RES increased by 40%': {},
  'Electro RES increased by 40%': {},
  'All Elemental RES increased by 20%': {},
  'Increases Shield Strength by 35%': {},
  'Increases incoming healing by 20%': {},
  "While the equipping character is in Nightsoul's Blessing and is on the field, their DMG dealt is increased by 15%":
    {},
  'When a nearby party member triggers a Nightsoul Burst, the equipping character regenerates 6 Elemental Energy':
    {},
};

// https://github.com/frzyc/genshin-optimizer/blob/master/libs/gi/consts/src/artifact.ts
// prettier-ignore
const GOOD_SET_KEYS = [
  'ADayCarvedFromRisingWinds', 'Adventurer', 'ArchaicPetra', 'AubadeOfMorningstarAndMoon', 'Berserker',
  'BlizzardStrayer', 'BloodstainedChivalry', 'BraveHeart', 'CelestialGift', 'CrimsonWitchOfFlames',
  'DeepwoodMemories', 'DefendersWill', 'DesertPavilionChronicle', 'DisenchantmentInDeepShadow',
  'EchoesOfAnOffering', 'EmblemOfSeveredFate', 'FinaleOfTheDeepGalleries', 'FlowerOfParadiseLost',
  'FragmentOfHarmonicWhimsy', 'Gambler', 'GildedDreams', 'GladiatorsFinale', 'GoldenTroupe',
  'HeartOfDepth', 'HeartOfTheFurnace', 'HuskOfOpulentDreams', 'Instructor', 'Lavawalker',
  'LongNightsOath', 'LuckyDog', 'MaidenBeloved', 'MarechausseeHunter', 'MartialArtist',
  'NightOfTheSkysUnveiling', 'NighttimeWhispersInTheEchoingWoods', 'NoblesseOblige', 'NymphsDream',
  'ObsidianCodex', 'OceanHuedClam', 'PaleFlame', 'ResolutionOfSojourner', 'RetracingBolide',
  'ScarletProof', 'Scholar', 'ScrollOfTheHeroOfCinderCity', 'ShimenawasReminiscence',
  'SilkenMoonsSerenade', 'SongOfDaysPast', 'TenacityOfTheMillelith', 'TheExile', 'ThunderingFury',
  'Thundersoother', 'TinyMiracle', 'TravelingDoctor', 'UnfinishedReverie', 'VermillionHereafter',
  'ViridescentVenerer', 'VourukashasGlow', 'WanderersTroupe',
];

describe('2-piece flat bonuses (parsed from text by build-dataset.ts)', () => {
  const sets = dbAll(db.artifacts);
  // Prayer sets are one piece only.
  const withTwoPiece = sets.filter((s) => s.effect2Pc);

  it('keeps every set that has a 2-piece bonus', () => {
    expect(data.sets.map((s) => s.name)).toStrictEqual(
      withTwoPiece.map((s) => s.name),
    );
    for (const s of sets.filter((x) => !x.effect2Pc))
      expect(s.name).toMatch(/^Prayers /);
  });

  it('uses GOOD keys, so imported artifacts find their bonus', () => {
    expect(
      data.sets.map((s) => s.key).filter((k) => !GOOD_SET_KEYS.includes(k)),
    ).toStrictEqual([]);
  });

  it('scores each description as written', () => {
    for (const s of withTwoPiece) {
      // Pinned separately below.
      if (s.name === 'Adventurer') continue;
      const want = TWO_PIECE[s.effect2Pc!.replace(/\.$/, '')];
      expect(want, `unread 2pc text: ${s.name}: ${s.effect2Pc}`).toBeDefined();
      const app = genshinAdapter.sets().find((x) => x.name === s.name)!;
      expect(app.twoPiece, s.name).toStrictEqual(want);
    }
  });

  it('KNOWN MISMATCH: Adventurer 2pc is 1 HP instead of 1000', () => {
    expect(db.artifacts('Adventurer').effect2Pc).toBe(
      'Max HP increased by 1,000.',
    );
    const app = genshinAdapter.sets().find((x) => x.key === 'Adventurer')!;
    expect(app.twoPiece).toStrictEqual({ hp: 1 });
  });

  it('KNOWN MISMATCH: an off-element DMG 2pc still counts (ADR-0011)', () => {
    const ctx = buildContext({
      characterKey: 'neuvillette', // Hydro
      weaponKey: 'prototype_amber',
      buildLevel: 90,
      constraints: {},
      objective: 'avg_damage',
    });
    const piece = (slot: Artifact['slot']): Artifact => ({
      id: slot,
      setKey: 'CrimsonWitchOfFlames', // 2pc: Pyro DMG Bonus +15%
      slot,
      rarity: 5,
      level: 0,
      mainStat: 'hp',
      mainStatValue: 0,
      subStats: [],
    });
    const t = totals(ctx, [piece('flower'), piece('plume')]);
    // In game Pyro DMG does nothing for Hydro attacks: should be 0.
    expect(t.elemental_dmg).toBe(15);
  });
});
