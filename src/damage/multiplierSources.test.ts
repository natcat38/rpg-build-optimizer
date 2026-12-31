/**
 * Checks every damage-profile hit's multiplier, scaling and kind against the
 * installed `genshin-db` package, through the references in `__fixtures__`.
 */
import { createRequire } from 'node:module';
import { describe, it, expect } from 'vitest';
import { genshinAdapter } from '../game/genshin/adapter';
import { DAMAGE_PROFILES } from './profiles';
import {
  MULTIPLIER_SOURCES,
  type HitSource,
  type ParamName,
  type TalentSlot,
} from './__fixtures__/multiplierSources';
import type { DamageHit, HitKind } from './types';

interface Talent {
  attributes: { labels: string[]; parameters: Record<string, number[]> };
}
const genshindb = createRequire(import.meta.url)('genshin-db') as {
  talents(name: string): ({ name: string } & Record<TalentSlot, Talent>) | null;
};

/** Talent level 9. */
const LEVEL_INDEX = 8;
/** Profiles round to as few as 2 decimals. */
const TOLERANCE = 0.005;

type Unit = DamageHit['scaling'] | 'enhancer';

/** What follows a `{paramN:..}` placeholder names the stat it scales on. */
function unitOf(suffix: string): Unit {
  if (/^\s*Max HP/.test(suffix)) return 'hp';
  if (/^\s*DEF/.test(suffix)) return 'def';
  if (/^\s*Elemental Mastery/.test(suffix)) return 'em';
  if (/^\s*(Normal|Charged) Attack DMG/.test(suffix)) return 'enhancer';
  if (/^\s*(ATK|[+/)×*]|$)/.test(suffix)) return 'atk';
  throw new Error(`unrecognised unit in genshin-db label: "${suffix}"`);
}

function readParam(
  character: string,
  slot: TalentSlot,
  label: string,
  param: ParamName,
) {
  const talent = genshindb.talents(character);
  if (talent?.name !== character)
    throw new Error(`genshin-db has no talents for ${character}`);
  const { labels, parameters } = talent[slot].attributes;
  const line = labels.find((l) => l.split('|')[0] === label);
  if (!line) throw new Error(`${character} ${slot}: no label "${label}"`);
  const match = line.match(new RegExp(`\\{${param}:([^}]*)\\}([^{]*)`));
  if (!match)
    throw new Error(
      `${character} ${slot} "${label}": no ${param} in "${line}"`,
    );
  const [, format, suffix] = match;
  if (!format.includes('P'))
    throw new Error(`${character} ${slot} "${label}": not a percentage`);
  const repeat = suffix.match(/[×*](\d+)/);
  return {
    percent: parameters[param][LEVEL_INDEX] * 100,
    unit: unitOf(suffix),
    repeat: repeat ? Number(repeat[1]) : undefined,
  };
}

function kindFromSlot(source: HitSource): HitKind | undefined {
  if (source.slot === 'combat2') return 'skill';
  if (source.slot === 'combat3') return 'burst';
  const { label } = source.terms[0];
  if (/^\d-Hit/.test(label)) return 'normal';
  if (/^Charged Attack/.test(label)) return 'charged';
  if (/Plunge/.test(label)) return 'plunge';
  return undefined;
}

/** The multiplier, scaling and kind `genshin-db` implies for one reference. */
function derive(character: string, source: HitSource) {
  const reads = source.terms.flatMap(({ label, params }) =>
    params.map((p) => readParam(character, source.slot, label, p)),
  );
  const [scaling, ...otherUnits] = new Set(reads.map((r) => r.unit));
  if (scaling === 'enhancer' || otherUnits.length > 0)
    throw new Error(
      `terms must share one stat, got ${[scaling, ...otherUnits]}`,
    );

  const repeat = reads.find((r) => r.repeat)?.repeat;
  if (repeat) expect([1, repeat], 'times').toContain(source.times);
  else expect(source.times, 'times without a ×N label').toBeUndefined();

  let factor = 1;
  if (source.enhancedBy) {
    const { slot, label, param } = source.enhancedBy;
    const enhancer = readParam(character, slot, label, param);
    expect(enhancer.unit, 'enhancedBy unit').toBe('enhancer');
    factor = enhancer.percent / 100;
  }

  const slotKind = kindFromSlot(source);
  if (source.gameKind)
    expect(source.gameKind.kind, 'redundant gameKind').not.toBe(slotKind);
  const kind = source.gameKind?.kind ?? slotKind;
  if (!kind)
    throw new Error('kind not implied by slot and label: add gameKind');

  const sum = reads.reduce((total, r) => total + r.percent, 0);
  return { multiplier: sum * (source.times ?? 1) * factor, scaling, kind };
}

const same = (a: string | number, b: string | number) =>
  typeof a === 'number' && typeof b === 'number'
    ? Math.abs(a - b) <= TOLERANCE
    : a === b;

const FIELDS = ['multiplier', 'scaling', 'kind'] as const;

const hitIds = (table: Record<string, string[]>) =>
  Object.entries(table)
    .flatMap(([key, names]) => names.map((name) => `${key} / ${name}`))
    .sort();

describe('damage profile multipliers against genshin-db', () => {
  it('has exactly one reference per hit', () => {
    const inProfiles = hitIds(
      Object.fromEntries(
        Object.entries(DAMAGE_PROFILES).map(([key, p]) => [
          key,
          p.hits.map((h) => h.name),
        ]),
      ),
    );
    const inFixture = hitIds(
      Object.fromEntries(
        Object.entries(MULTIPLIER_SOURCES).map(([key, refs]) => [
          key,
          Object.keys(refs),
        ]),
      ),
    );
    expect(inFixture).toEqual(inProfiles);
  });

  const mismatches: string[] = [];
  const names = new Map(
    genshinAdapter.characters().map((c) => [c.key, c.name]),
  );

  for (const [key, profile] of Object.entries(DAMAGE_PROFILES)) {
    for (const hit of profile.hits) {
      const source = MULTIPLIER_SOURCES[key]?.[hit.name];
      // A missing reference is reported by the test above.
      if (!source || 'unverifiable' in source) continue;

      it(`${key} / ${hit.name}`, () => {
        const game = derive(names.get(key)!, source);
        const recorded = source.knownMismatch?.profile ?? {};
        for (const field of FIELDS) {
          const known = recorded[field];
          if (known === undefined) {
            expect(
              same(hit[field], game[field]),
              `${field}: profile ${hit[field]}, genshin-db ${game[field]}`,
            ).toBe(true);
            continue;
          }
          expect(
            same(hit[field], known) && !same(known, game[field]),
            `stale knownMismatch for ${field}: profile ${hit[field]}, recorded ${known}, genshin-db ${game[field]}`,
          ).toBe(true);
          const expected = game[field];
          mismatches.push(
            `${key} / ${hit.name}: ${field} is ${known}, expected ${typeof expected === 'number' ? +expected.toFixed(4) : expected}`,
          );
        }
      });
    }
  }

  it('reports known mismatches and unverifiable hits by name', () => {
    const unverifiable = Object.entries(MULTIPLIER_SOURCES).flatMap(
      ([key, refs]) =>
        Object.entries(refs).flatMap(([name, ref]) =>
          'unverifiable' in ref
            ? [`${key} / ${name}: ${ref.unverifiable}`]
            : [],
        ),
    );
    if (mismatches.length > 0)
      console.warn(`Known mismatches:\n${mismatches.join('\n')}`);
    if (unverifiable.length > 0)
      console.warn(`Unverifiable:\n${unverifiable.join('\n')}`);
  });
});
