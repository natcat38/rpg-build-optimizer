import { describe, it, expect } from 'vitest';
import {
  BUILDS,
  CHARACTERS,
  LIGHT_CONES,
  ORNAMENT_SETS,
  RELIC_SETS,
  TEAMS,
} from './data';
import { agree } from './compare';
import type { MainStats, Source, Stat } from './types';

const DATE = /^\d{4}-\d{2}-\d{2}$/;

function checkSource(s: Source) {
  expect(s.url).toMatch(/^https:\/\//);
  expect(s.checkedOn).toMatch(DATE);
  expect(s.updatedOn).toMatch(DATE);
  expect(s.updatedOn <= s.checkedOn).toBe(true);
}

/** What each piece can roll: prydwen.gg/star-rail/guides/relics. */
const BASE: Stat[] = ['HP%', 'ATK%', 'DEF%'];
const CAN_HAVE: Record<keyof MainStats, Stat[]> = {
  body: [...BASE, 'CRIT Rate', 'CRIT DMG', 'Outgoing Healing'],
  feet: [...BASE, 'Speed'],
  sphere: [...BASE, 'Quantum DMG', 'Ice DMG', 'Fire DMG', 'Physical DMG'],
  rope: [...BASE, 'Energy Regen'],
};

describe.each(Object.entries(BUILDS))('build %s', (id, build) => {
  const { path } = CHARACTERS[build.characterKey];

  it('has two guides from two websites', () => {
    expect(build.id).toBe(id);
    build.guides.forEach((g) => checkSource(g.source));
    const [a, b] = build.guides.map((g) => new URL(g.source.url).hostname);
    expect(a).not.toBe(b);
  });

  it('names only things that exist and fit the character', () => {
    for (const g of build.guides) {
      expect(new Set(g.lightCones).size).toBe(g.lightCones.length);
      for (const c of g.lightCones)
        expect([path, 'other'], c).toContain(LIGHT_CONES[c]?.path);
      for (const s of g.relicSets) expect(RELIC_SETS).toContain(s);
      for (const s of g.ornamentSets) expect(ORNAMENT_SETS).toContain(s);
      for (const slot of Object.keys(CAN_HAVE) as (keyof MainStats)[]) {
        const stats = g.mainStats[slot];
        if (stats !== 'any')
          for (const s of stats) expect(CAN_HAVE[slot], slot).toContain(s);
      }
      expect(new Set(g.topSkills).size).toBe(g.topSkills.length);
      if (path !== 'Remembrance')
        expect(g.topSkills.join()).not.toMatch(/memo/);
      if (path !== 'Elation') expect(g.topSkills).not.toContain('elation');
      expect(g.speed.min ?? g.speed.under ?? g.speed.text).toBeDefined();
    }
  });

  it('has guides that agree on something in every part of the advice', () => {
    const a = agree(build);
    for (const list of [
      a.skills,
      a.relicSets,
      a.ornamentSets,
      a.subStats,
      ...Object.values(a.mainStats),
    ])
      expect(list.length).toBeGreaterThan(0);
  });
});

describe.each(TEAMS)('team $id', (team) => {
  it('is sourced and expires after it was checked', () => {
    checkSource(team.source);
    expect(team.sample).toBeGreaterThan(0);
    expect(team.reviewBy > team.source.checkedOn).toBe(true);
  });

  it('has four different characters', () => {
    const keys = team.members.map((id) => BUILDS[id].characterKey);
    expect(new Set(keys).size).toBe(4);
  });
});
