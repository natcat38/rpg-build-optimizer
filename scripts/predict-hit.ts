/**
 * Predicts one hit you can check in Genshin yourself (`npm run damage:predict`).
 *
 *   npm run damage:predict -- <GOOD export.json> <character> <enemy level> [ATK] [DMG bonus %]
 *
 * It rebuilds the character from the export with the app's own code, then prints
 * the stat page it expects and the first Normal Attack hit. Compare the stat page
 * first: if that differs, the inputs are wrong, not the formula. Pass the ATK and
 * DMG bonus the game shows to test the formula alone. Steps:
 * docs/runbooks/testing.md.
 */
import { readFileSync } from 'fs';
import genshindb from 'genshin-db';
import { computeHitDamage, effectiveStat } from '../src/damage/formula';
import type { DamageHit } from '../src/damage/types';
import { genshinAdapter } from '../src/game/genshin/adapter';
import { parseGOOD, parseGOODRoster } from '../src/import/good';
import { buildContext } from '../src/optimizer/context';
import { totals } from '../src/optimizer/score';

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const [file, key, enemyArg, atkArg, bonusArg] = process.argv.slice(2);
const enemyLevel = Number(enemyArg);
if (!file || !key || !(enemyLevel > 0))
  fail(
    'Usage: npm run damage:predict -- <GOOD export.json> <character> <enemy level> [ATK] [DMG bonus %]',
  );

const good: unknown = JSON.parse(readFileSync(file, 'utf-8'));
const artifacts = parseGOOD(good);
if ('error' in artifacts) fail(`${file} is not a GOOD export`);
const entry = parseGOODRoster(good)[key];
const character = genshinAdapter.character(key);
if (!entry?.weaponKey || !entry.talents || !character)
  fail(`${key} needs a weapon and talent levels in the export`);
// The dataset has stats at set levels only, one level for character and weapon.
if (entry.level !== 90 || entry.weaponLevel !== 90)
  fail(
    `${key} is level ${entry.level} with a level ${entry.weaponLevel} weapon; both must be 90`,
  );

const talent = genshindb.talents(character.name)!.combat1;
const [label, value] = talent.attributes.labels[0].split('|');
const param = /^\{(param\d+):F\dP\}$/.exec(value)?.[1];
if (!param) fail(`cannot read one hit from "${label}|${value}"`);

const ctx = buildContext({
  characterKey: key,
  weaponKey: entry.weaponKey,
  buildLevel: 90,
  constraints: {},
  objective: 'crit_value',
});
// 4-piece bonuses need something to trigger them, so a clean first hit has none.
for (const set of Object.values(ctx.setBonuses)) set.four = undefined;
const equipped = artifacts.filter((a) => a.location === key);
const sheet = totals(ctx, equipped);

const elemental = character.weaponType === 'catalyst';
const bonusKey = elemental ? 'elemental_dmg' : 'physical_dmg';
// An off-element goblet does nothing for this character (ADR-0014).
for (const a of equipped)
  if (a.element && a.element !== character.element)
    sheet.elemental_dmg = (sheet.elemental_dmg ?? 0) - a.mainStatValue;

const atk = atkArg ? Number(atkArg) : effectiveStat(ctx.base, sheet, 'atk');
const bonus = bonusArg ? Number(bonusArg) : (sheet[bonusKey] ?? 0);
const hit: DamageHit = {
  name: label,
  kind: 'normal',
  scaling: 'atk',
  multiplier: talent.attributes.parameters[param][entry.talents.auto - 1] * 100,
  bonus: elemental ? 'elemental' : 'physical',
  reaction: 'none',
  weight: 1,
};
const damage = (crit_rate: number) =>
  Math.round(
    computeHitDamage(
      { atk },
      { atk, [bonusKey]: bonus, crit_rate, crit_dmg: sheet.crit_dmg },
      hit,
      {
        profile: { characterKey: key, hits: [hit], source: '' },
        enemy: { level: enemyLevel, res: 0.1 },
        charLevel: 90,
      },
    ),
  );

const pct = (n = 0) => `${n.toFixed(1)}%`;
const weapon = genshinAdapter.weapon(entry.weaponKey)!;
console.log(`${character.name}, ${weapon.name}, ${equipped.length} artifacts

1. The stat page should show
   Max HP ${Math.round(effectiveStat(ctx.base, sheet, 'hp'))}   ATK ${Math.round(effectiveStat(ctx.base, sheet, 'atk'))}   DEF ${Math.round(effectiveStat(ctx.base, sheet, 'def'))}   EM ${Math.round(sheet.em ?? 0)}
   CRIT Rate ${pct(sheet.crit_rate)}   CRIT DMG ${pct(sheet.crit_dmg)}   ER ${pct(sheet.er_pct)}
   ${elemental ? `${character.element} DMG` : 'Physical DMG'} ${pct(sheet[bonusKey])}

2. First Normal Attack (Talent ${entry.talents.auto}) on a level ${enemyLevel} enemy with 10% RES
   using ATK ${Math.round(atk)} and ${pct(bonus)} DMG bonus
   no crit ${damage(0)}   crit ${damage(100)}

Not counted, so the game may differ: ${weapon.name}: ${genshindb.weapons(weapon.name)?.r1?.description ?? 'no passive'}`);
