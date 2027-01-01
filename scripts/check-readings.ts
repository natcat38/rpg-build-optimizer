/**
 * Replays damage numbers players read in WuWa and HSR through each game's
 * published formula (`npm run readings:check`).
 *
 * The app has no damage maths for these games yet. This proves the formulas
 * reproduce the games, and the readings become the first tests of that code.
 * Sources, inputs and gaps: docs/research/2026-12-31-wuwa-damage-verification.md
 * and docs/research/2026-12-31-hsr-damage-verification.md.
 */

/** Level only. DEF shred is untested: no reading covers it. */
const wuwaDef = (level: number, enemy: number) =>
  (800 + 8 * level) / (800 + 8 * level + 792 + 8 * enemy);

const hsrDef = (level: number, enemy: number) =>
  (200 + 10 * level) / (200 + 10 * level + 200 + 10 * enemy);

type Reading = [name: string, computed: number, shown: number];

const hsr = (
  name: string,
  atk: number,
  multiplier: number,
  bonus: number,
  [level, enemy]: [number, number],
  res: number,
  toughness: number,
  shown: number,
): Reading => [
  name,
  atk * multiplier * (1 + bonus / 100) * hsrDef(level, enemy) * res * toughness,
  shown,
];

const READINGS: Record<string, Reading[]> = {
  // 17173 (2026-03-16) and wuthering-waves-optimizer's calculator test.
  WuWa: [
    // The article does not print the enemy level; its DEF factor implies 100.
    ['Tune Break', 10027 * 16 * 0.8 * wuwaDef(90, 100), 62689],
    ['Tune response', 10027 * 18.8075 * 0.9 * wuwaDef(90, 100) * 1.5, 124349],
    // DEF factor as published: the enemy level is not given.
    ['Calcharo basic', 930 * 0.2942 * 1.12 * 0.9 * 0.4857142857, 134],
  ],
  // Arkkus (pre-release) and Nable (2023-05-14), all level 60 or below, no crit.
  HSR: [
    hsr('Tingyun 1', 1062, 0.6, 35.8, [50, 50], 0.8, 0.9, 312),
    hsr('Tingyun 2', 1062, 0.6, 35.8, [50, 50], 0.8, 1, 346),
    hsr('Tingyun 3', 1062, 0.6, 35.8, [50, 50], 1, 0.9, 390),
    hsr('Tingyun 4', 1352, 0.6, 35.8, [50, 50], 1, 1, 551),
    hsr('Qingque 1', 1432, 0.7, 43.6, [50, 50], 0.8, 0.9, 518),
    hsr('Qingque 2', 1432, 0.7, 43.6, [50, 50], 1, 0.9, 648),
    hsr('Qingque 3', 1776, 0.7, 43.6, [50, 50], 1, 1, 893),
    hsr('Gepard', 713, 0.6, 3.2, [50, 50], 1, 1, 221),
    hsr('March 7th', 130, 0.5, 0, [16, 16], 1, 0.9, 29),
    hsr('Serval Shock', 1820, 0.52, 20.6, [60, 49], 0.8, 0.9, 441),
    hsr('Hook Burn', 1294, 0.3, 52.3, [40, 49], 0.8, 0.9, 198),
  ],
};

let missed = 0;
for (const [game, readings] of Object.entries(READINGS))
  for (const [name, computed, shown] of readings) {
    // The games print whole numbers and the stat inputs are rounded too.
    const ok = Math.abs(computed - shown) <= 1;
    if (!ok) missed++;
    console.log(
      `${ok ? 'match' : 'MISS '}  ${game.padEnd(4)}  ${name.padEnd(14)}  formula ${computed.toFixed(1).padStart(8)}  game ${shown}`,
    );
  }
if (missed) {
  console.error(`readings:check failed: ${missed} did not match`);
  process.exitCode = 1;
}
