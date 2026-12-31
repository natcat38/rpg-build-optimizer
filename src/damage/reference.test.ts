import { describe, it, expect } from 'vitest';
import { additiveBase, computeHitDamage } from './formula';
import {
  CATALYZE_REFERENCE,
  LEVEL_MULTIPLIER_REFERENCE,
  REFERENCE_CASES,
  type ReferenceCase,
} from './__fixtures__/referenceCases';

function replay(c: ReferenceCase): number {
  const totals =
    c.roll === 'average'
      ? c.totals
      : { ...c.totals, crit_rate: c.roll === 'crit' ? 100 : 0 };
  const hits = c.secondScaling ? [c.hit, c.secondScaling] : [c.hit];
  const context = {
    profile: { characterKey: c.id, hits, source: c.source.url },
    enemy: c.enemy,
    charLevel: c.charLevel,
  };
  return hits.reduce(
    (sum, h) => sum + computeHitDamage(c.base, totals, h, context),
    0,
  );
}

describe('damage numbers from outside this repo', () => {
  for (const c of REFERENCE_CASES) {
    const test = c.disagreement ? it.fails : it;
    test(`${c.id} (${c.evidence})`, () => {
      const got = replay(c);
      expect(
        Math.abs(got - c.expected),
        `computed ${got.toFixed(2)}, source says ${c.expected} (${c.source.url})`,
      ).toBeLessThanOrEqual(c.tolerance);
    });
  }
});

describe('catalyze base damage against gcsim', () => {
  for (const [reaction, coefficient] of CATALYZE_REFERENCE.coefficients) {
    it.each(LEVEL_MULTIPLIER_REFERENCE.values)(
      `${reaction} at level %i`,
      (level, levelMultiplier) => {
        expect(additiveBase(reaction, 0, level) / coefficient).toBeCloseTo(
          levelMultiplier,
          5,
        );
      },
    );
  }
});
