import { describe, it, expect } from 'vitest';
import { agree } from './compare';
import { BUILDS, LIGHT_CONES } from './data';
import { advise, betterCones } from './optimise';
import type { Member } from './rank';
import { CONE_SCORES, TARGETS } from './targets';
import type { GearAnswers } from './types';

const member = (
  id: string,
  lightCone: string,
  gear: GearAnswers = {},
): Member => ({
  characterKey: id,
  build: BUILDS[id],
  agreed: agree(BUILDS[id]),
  owned: true,
  main: true,
  answers: { skills: {}, lightCone },
  gear,
});

describe('targets and scores', () => {
  it('cover every build, and name only what its guides list', () => {
    expect(Object.keys(TARGETS).sort()).toEqual(Object.keys(BUILDS).sort());
    for (const [id, lists] of Object.entries(CONE_SCORES))
      for (const cone of lists.flatMap((l) => Object.keys(l)))
        expect(agree(BUILDS[id]).lightCones, `${id} ${cone}`).toContain(cone);
    for (const { byCone = {}, note } of Object.values(TARGETS))
      for (const cone of [...Object.keys(byCone), ...(note?.cones ?? [])])
        expect(LIGHT_CONES).toHaveProperty([cone]);
  });
});

describe('better light cones', () => {
  const names = (id: string, cone: string) =>
    betterCones(member(id, cone)).map((c) => c.lightCone);

  it('lists the ones a guide scores higher, best first', () => {
    const [best, second] = betterCones(
      member('evanescia', 'Tomorrow, Together'),
    );
    expect(best.lightCone).toBe('Until the Flowers Bloom Again');
    expect(second.lightCone).toBe("Today's Good Luck");
    expect(second.high).toBeCloseTo(15.3, 1); // 112.5 / 97.6
  });

  it('leaves out one the two guides disagree about', () => {
    expect(names('sparxie', "Mushy Shroomy's Adventures")).toEqual([
      'Dazzled by a Flowery World',
    ]);
  });

  it('has nothing for the best one, or one nobody scores', () => {
    expect(names('acheron', 'Along the Passing Shore')).toEqual([]);
    expect(names('acheron', 'other')).toEqual([]);
  });
});

describe('relic advice', () => {
  const stats = (rate: number, dmg: number, more = {}) => ({
    stats: { 'CRIT Rate': rate, 'CRIT DMG': dmg, ...more },
  });

  it('waits until every number is filled in', () => {
    const a = advise(
      member('acheron', 'other', { stats: { 'CRIT Rate': 40 } }),
    );
    expect(a.missing).toEqual(['CRIT DMG', 'ATK']);
    expect(a.next).toBeUndefined();
  });

  it('looks for the first stat below its target, in the guide order', () => {
    const next = (rate: number, dmg: number) =>
      advise(member('archer', 'other', stats(rate, dmg, { ATK: 2800 })));
    expect(next(60, 90).short.map((g) => g.goal.stat)).toEqual([
      'CRIT Rate',
      'CRIT DMG',
    ]);
    expect(next(60, 90).next).toBe('CRIT Rate');
    expect(next(85, 90).next).toBe('CRIT DMG');
  });

  it('never looks for CRIT Rate past the top the guide gives', () => {
    const a = advise(member('archer', 'other', stats(100, 300, { ATK: 2800 })));
    expect(a.next).toBe('CRIT DMG');
  });

  // Page crit and the better small stat in fribbels' optimizer, read 2027-01-01
  // (docs/research/hsr-guide-check.md).
  it.each([
    ['archer', 80.2, 141.1, 'CRIT Rate'],
    ['himeko-nova', 93.2, 136.9, 'CRIT Rate'],
    ['evanescia', 71.6, 221.6, 'CRIT DMG'],
    ['evanescia', 72.3, 359.2, 'CRIT DMG'],
    ['saber', 80.7, 164.2, 'CRIT DMG'],
    ['saber', 80, 309.3, 'CRIT DMG'],
    ['cyrene', 50.5, 166.8, 'CRIT DMG'],
    ['cyrene', 51.8, 255.7, 'CRIT DMG'],
    ['yao-guang', 88.5, 266.8, 'CRIT DMG'],
  ])('agrees with a simulation: %s at %d / %d', (id, rate, dmg, better) => {
    const gear = stats(rate, dmg, { ATK: 9999, HP: 9999 });
    expect(advise(member(id, 'other', gear)).next).toBe(better);
  });

  it('changes its targets with the light cone', () => {
    const ask = (cone: string) =>
      advise(member('mortenax-blade', cone)).missing;
    expect(ask('Before the Tutorial Mission Starts')[0]).toBe(
      'Effect Hit Rate',
    );
    expect(ask('Reforged in Hellfire')).not.toContain('Effect Hit Rate');
    const yao = (cone: string) =>
      advise(member('yao-guang', cone, stats(75, 85))).short.length;
    expect(yao('When She Decided to See')).toBe(0);
    expect(yao("Mushy Shroomy's Adventures")).toBe(1);
  });

  it('suggests a main stat when small stats cannot close the gap', () => {
    const kafka = (rate: number) =>
      advise(
        member('kafka', 'other', {
          stats: { 'Effect Hit Rate': rate, ATK: 3000 },
          body: 'ATK%',
        }),
      ).swap;
    expect(kafka(30)).toMatchObject({ slot: 'body', to: 'Effect Hit Rate' });
    expect(kafka(70)).toBeUndefined();
  });
});
