import { describe, it, expect } from 'vitest';
import {
  BUILDS,
  CHARACTERS,
  LIGHT_CONES,
  MODES,
  ORNAMENT_SETS,
  RELIC_SETS,
  TEAMS,
} from './data';
import { agree } from './compare';
import type { MainStats, ModeKey, Source, Stat } from './types';

/** Not for the character's Path, but a guide lists it for its stats. */
const OFF_PATH = [
  'Time Waits for No One',
  'Post-Op Conversation',
  'Flames Afar',
  'Thus Burns the Dawn',
];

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
  body: [
    ...BASE,
    'CRIT Rate',
    'CRIT DMG',
    'Outgoing Healing',
    'Effect Hit Rate',
  ],
  feet: [...BASE, 'Speed'],
  sphere: [
    ...BASE,
    'Quantum DMG',
    'Ice DMG',
    'Fire DMG',
    'Physical DMG',
    'Lightning DMG',
    'Wind DMG',
    'Imaginary DMG',
  ],
  rope: [...BASE, 'Energy Regen', 'Break Effect'],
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
        expect(LIGHT_CONES[c]?.path === path || OFF_PATH.includes(c), c).toBe(
          true,
        );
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

it.each(Object.entries(MODES))('mode %s is sourced', (key, mode) => {
  checkSource(mode.source);
  expect(mode.sample).toBeGreaterThan(0);
  expect(mode.endsOn > mode.source.updatedOn).toBe(true);
  // The source lists 21 teams for each mode.
  expect(TEAMS.filter((t) => t.usage[key as ModeKey])).toHaveLength(21);
});

it('has a player count or a source of its own for every team', () => {
  for (const { id, usage, source } of TEAMS) {
    expect(Object.keys(usage).length > 0, id).toBe(!source);
    if (source) checkSource(source);
  }
});

it('has no team twice, and no build without a team', () => {
  const ids = (xs: string[]) => new Set(xs).size;
  expect(ids(TEAMS.map((t) => t.id))).toBe(TEAMS.length);
  expect(ids(TEAMS.map((t) => t.name))).toBe(TEAMS.length);
  expect(ids(TEAMS.map((t) => [...t.members].sort().join()))).toBe(
    TEAMS.length,
  );
  expect(new Set(TEAMS.flatMap((t) => t.members))).toEqual(
    new Set(Object.keys(BUILDS)),
  );
});

it.each(TEAMS)('team $id has four different characters', (team) => {
  const keys = team.members.map((id) => BUILDS[id].characterKey);
  expect(new Set(keys).size).toBe(4);
});
