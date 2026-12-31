/**
 * Checks the curated 4pc table against the game's own set text. Key hygiene
 * (no unknown set, none both curated and unmodelled) is in setBonuses.test.ts.
 */
import genshindb from 'genshin-db';
import { describe, expect, it } from 'vitest';
import { genshinAdapter } from '../game/genshin/adapter';
import { ELEMENTS } from '../game/types';
import {
  FIELD_WORDING,
  SET_BONUS_CLAIMS,
  UNLISTED_FOUR_PIECE,
} from './__fixtures__/setBonusSources';
import {
  FOUR_PIECE_BONUSES,
  UNMODELLED_FOUR_PIECE,
  fourPieceVector,
  type FourPieceBonus,
} from './setBonuses';

const keyByName = new Map(genshinAdapter.sets().map((s) => [s.name, s.key]));

const gameSets = genshindb
  .artifacts('names', { matchCategories: true })
  .flatMap((name) => {
    const set = genshindb.artifacts(name as string);
    return set && 'effect4Pc' in set && set.effect4Pc
      ? [{ name: set.name, two: set.effect2Pc, four: set.effect4Pc }]
      : [];
  });

const gameText = new Map(gameSets.map((s) => [keyByName.get(s.name), s]));

/** Every number an entry carries, keyed the way the claims name them. */
function numbersIn(e: FourPieceBonus): Record<string, number> {
  const groups = {
    sheet: e.sheet,
    hitDmg: e.hitDmg,
    burstDmgFromEr: e.burstDmgFromEr,
  };
  return Object.fromEntries(
    Object.entries(groups).flatMap(([group, values]) =>
      Object.entries(values ?? {}).map(([k, v]) => [`${group}.${k}`, v]),
    ),
  );
}

const LABEL = {
  verified: '',
  unverifiable: 'UNVERIFIABLE ',
  mismatch: 'KNOWN MISMATCH ',
};

describe('curated 4pc bonuses against the game text', () => {
  it('records a source for every curated number, and for nothing else', () => {
    const fields = (table: Record<string, string[]>) =>
      Object.fromEntries(
        Object.entries(table).map(([key, f]) => [key, [...f].sort()]),
      );
    expect(
      fields(
        Object.fromEntries(
          Object.entries(SET_BONUS_CLAIMS).map(([key, claims]) => [
            key,
            claims.map((c) => c.field),
          ]),
        ),
      ),
    ).toEqual(
      fields(
        Object.fromEntries(
          Object.entries(FOUR_PIECE_BONUSES).map(([key, e]) => [
            key,
            Object.keys(numbersIn(e)),
          ]),
        ),
      ),
    );
  });

  const rows = Object.entries(SET_BONUS_CLAIMS).flatMap(([key, claims]) =>
    claims.map((claim) => ({
      title: `${LABEL[claim.status]}${key} ${claim.field}`,
      key,
      claim,
    })),
  );

  it.each(rows)('$title', ({ key, claim }) => {
    const entry = FOUR_PIECE_BONUSES[key];
    const set = gameText.get(key);
    const text = claim.with2pc ? `${set?.two}\n${set?.four}` : set?.four;

    const match = text?.match(claim.pattern);
    if (!match) expect.fail(`${claim.pattern} not found in: ${text}`);
    expect(match[0]).toContain(claim.wording);
    expect(claim.wording).toMatch(FIELD_WORDING[claim.field]!);

    const read = match.slice(1).map(Number);
    const fromText = claim.derive(...read);
    const curated = numbersIn(entry)[claim.field];

    if (claim.status === 'mismatch') {
      expect(fromText, 'the text now agrees: re-check').not.toBe(claim.curated);
      expect(curated, 'the value changed: update the claim').toBe(
        claim.curated,
      );
    } else {
      expect(curated, text).toBeCloseTo(fromText, 10);
    }
    if (claim.uptime) expect(entry.uptime).toContain(claim.uptime(...read));
  });

  it('limits a sheet DMG bonus to the element the text names', () => {
    for (const [key, e] of Object.entries(FOUR_PIECE_BONUSES)) {
      if (!e.sheet?.elemental_dmg) continue;
      const { two, four } = gameText.get(key)!;
      // Crimson Witch's 4pc scales "the 2-Piece Set Bonus", so read both.
      const named = /(\w+) DMG(?: Bonus)?\b/g;
      const elements = [...`${two} ${four}`.matchAll(named)]
        .map((m) => m[1].toLowerCase())
        .filter((w) => (ELEMENTS as readonly string[]).includes(w));
      expect(e.sheetElement, key).toBe(elements[0]);
      if (e.sheetElement)
        expect(
          fourPieceVector(key, { element: 'cryo' })?.elemental_dmg,
          key,
        ).toBeUndefined();
    }
  });

  it('gates on weapon classes exactly where the text does', () => {
    for (const [key, e] of Object.entries(FOUR_PIECE_BONUSES)) {
      const named = gameText
        .get(key)
        ?.four.match(/\b(Sword|Claymore|Polearm|Bow|Catalyst)\b/g);
      expect([...(e.weaponTypes ?? [])].sort(), key).toEqual(
        (named ?? []).map((w) => w.toLowerCase()).sort(),
      );
    }
  });

  it('accounts for every 4pc set in the game, apart from the known gap', () => {
    // A set newer than the snapshot has no key, so it shows up by name.
    const unlisted = gameSets
      .map((s) => keyByName.get(s.name) ?? s.name)
      .filter(
        (key) => !(key in FOUR_PIECE_BONUSES || key in UNMODELLED_FOUR_PIECE),
      );
    expect(unlisted.sort()).toEqual([...UNLISTED_FOUR_PIECE].sort());
  });
});
