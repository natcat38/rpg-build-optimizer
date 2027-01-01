import { describe, it, expect } from 'vitest';
import { BUILDS, CHARACTERS, SETS, TEAMS, WEAPONS } from './data';
import { agree } from './compare';
import type { Source } from './types';

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const builds = Object.entries(BUILDS);

function checkSource(s: Source) {
  expect(s.url).toMatch(/^https:\/\//);
  expect(s.checkedOn).toMatch(DATE);
  expect(s.updatedOn).toMatch(DATE);
  expect(s.updatedOn <= s.checkedOn).toBe(true);
}

describe.each(builds)('build %s', (id, build) => {
  const guides = build.guides.filter((g) => g !== undefined);

  it('belongs to a real character and has one guide, or two from two websites', () => {
    expect(build.id).toBe(id);
    expect(CHARACTERS).toHaveProperty(build.characterKey);
    guides.forEach((g) => checkSource(g.source));
    const sites = guides.map((g) => new URL(g.source.url).hostname);
    expect(new Set(sites).size).toBe(guides.length);
  });

  it('names only weapons the character can hold, and sets that exist', () => {
    const type = CHARACTERS[build.characterKey].weaponType;
    for (const g of guides) {
      expect(new Set(g.weapons).size).toBe(g.weapons.length);
      for (const w of g.weapons) expect(WEAPONS[w]?.type, w).toBe(type);
      for (const s of g.sets) expect(SETS).toContain(s);
      for (const stats of Object.values(g.mainStats))
        expect(stats.length).toBeGreaterThan(0);
    }
  });

  it('has one to three different top skills, at least one shared', () => {
    for (const { topSkills } of guides) {
      expect(topSkills.length).toBeGreaterThanOrEqual(1);
      expect(topSkills.length).toBeLessThanOrEqual(3);
      expect(new Set(topSkills).size).toBe(topSkills.length);
    }
    expect(agree(build).skills.length).toBeGreaterThan(0);
  });

  it('scores only listed weapons, the best one at 100', () => {
    const scores = build.numbers?.weaponScores;
    if (!scores) return;
    const { weapons } = agree(build);
    for (const w of Object.keys(scores)) expect(weapons).toContain(w);
    expect(Math.max(...Object.values(scores))).toBe(100);
  });

  it('counts set crit only for a set it recommends', () => {
    for (const s of Object.keys(build.numbers?.setCrit ?? {}))
      expect(agree(build).sets).toContain(s);
  });
});

describe.each(TEAMS)('team $id', (team) => {
  it('is sourced and expires after it was checked', () => {
    checkSource(team.source);
    expect(team.gameVersion).not.toBe('');
    expect(team.tower ?? team.wastes).toBeDefined();
    expect(team.reviewBy > team.source.checkedOn).toBe(true);
  });

  it('has three slots that three different characters can fill', () => {
    expect(team.slots).toHaveLength(3);
    const first = team.slots.map((options) => options[0].characterKey);
    expect(new Set(first).size).toBe(3);
    for (const o of team.slots.flat())
      expect(BUILDS[o.buildId]?.characterKey).toBe(o.characterKey);
  });
});
