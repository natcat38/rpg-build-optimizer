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

  it('looks for the stat below its target, with its worth', () => {
    const a = advise(
      member('acheron', 'other', {
        ...stats(40, 200, { ATK: 3700 }),
        body: 'CRIT Rate',
      }),
    );
    expect(a.short.map((g) => g.goal.stat)).toEqual(['CRIT Rate']);
    // 1 + 0.42916 x 2 over 1 + 0.4 x 2
    expect(a.next!.stat).toBe('CRIT Rate');
    expect(a.next!.percent).toBeCloseTo(3.24, 2);
    expect(a.keep).toBe('CRIT Rate');
  });

  it('suggests the other crit body piece when it is clearly better', () => {
    const a = advise(
      member('saber', 'other', {
        ...stats(20, 200, { ATK: 2400 }),
        body: 'CRIT DMG',
      }),
    );
    // 1 + 0.524 x 1.352 over 1 + 0.2 x 2
    expect(a.swap).toMatchObject({ slot: 'body', to: 'CRIT Rate' });
    expect(a.swap!.percent).toBeCloseTo(22.03, 2);
  });

  it('does not rush a body piece the guides want but the numbers do not', () => {
    const a = advise(
      member('gilgamesh', 'other', {
        ...stats(60, 156, { ATK: 3000 }),
        body: 'CRIT DMG',
      }),
    );
    expect(a.keep).toBeUndefined();
    expect(a.swap).toBeUndefined();
    // 1 + 0.924 x 0.912 over 1 + 0.6 x 1.56
    expect(a.noRush!.percent).toBeCloseTo(-4.82, 1);
  });

  it('never values CRIT Rate past the top the guide gives', () => {
    const a = advise(member('archer', 'other', stats(99, 90, { ATK: 2800 })));
    expect(a.next!.stat).toBe('CRIT DMG');
    const full = advise(
      member('archer', 'other', stats(100, 300, { ATK: 2800 })),
    );
    expect(full.next!.stat).toBe('CRIT DMG');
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
