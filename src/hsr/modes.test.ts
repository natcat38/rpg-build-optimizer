import { describe, expect, it } from 'vitest';
import { BUILDS, CHARACTERS, TEAMS } from './data';
import { ELEMENT, MODE_PLANS, person, planMode, type Planned } from './modes';
import type { Account } from './rank';
import type { ModeKey } from './types';

const KEYS = Object.keys(MODE_PLANS) as ModeKey[];
const own = (keys: string[]): Account => ({
  characters: Object.fromEntries(keys.map((k) => [k, { skills: {} }])),
  gear: {},
});
const ownTeams = (...ids: string[]) =>
  own(
    ids.flatMap((id) =>
      TEAMS.find((t) => t.id === id)!.members.map(
        (m) => BUILDS[m].characterKey,
      ),
    ),
  );
const everyone = own(Object.keys(CHARACTERS));
const ids = (plan: Planned[]) => plan.map((p) => p.pick?.team.id);

describe('HSR mode plans', () => {
  it.each(KEYS)('%s is sourced, and its damage dealers have a team', (key) => {
    const { fights, source, endsOn } = MODE_PLANS[key];
    expect(source.url).toMatch(/^https:\/\//);
    expect(source.updatedOn <= source.checkedOn).toBe(true);
    expect(endsOn > source.checkedOn).toBe(true);
    const mains = TEAMS.map((t) => BUILDS[t.members[0]].characterKey);
    for (const name of fights.flatMap((f) => f.best))
      expect(mains, name).toContain(name);
  });

  it('knows the element of every main damage dealer, as the guides do', () => {
    for (const { members } of TEAMS) {
      const { characterKey, guides } = BUILDS[members[0]];
      expect(ELEMENT[characterKey], characterKey).toBeTruthy();
      for (const { mainStats } of guides)
        for (const stat of mainStats.sphere === 'any' ? [] : mainStats.sphere)
          if (stat.endsWith(' DMG'))
            expect(stat).toBe(`${ELEMENT[characterKey]} DMG`);
    }
  });

  it.each(KEYS)('%s fills every fight and repeats nobody', (key) => {
    const plan = planMode(key, everyone);
    expect(plan.every((p) => p.pick)).toBe(true);
    const people = plan
      .filter((p) => !p.fight.reuse)
      .flatMap((p) => p.pick!.members.map((m) => person(m.characterKey)));
    expect(new Set(people).size).toBe(people.length);
  });

  it('sends the damage dealer the guide names to each fight', () => {
    expect(
      planMode('pf', everyone).map((p) => p.pick!.members[0].characterKey),
    ).toEqual(['evanescia', 'himeko-nova', 'dan-heng-imbibitor-lunae']);
  });

  it('gives Starward the next one the guide names when the first is taken', () => {
    const plan = planMode('pf', ownTeams('evanescia', 'himeko-nova', 'mydei'));
    expect(ids(plan)).toEqual(['evanescia', 'himeko-nova', 'mydei']);
  });

  it('matches a weakness when the guide names nobody the player has', () => {
    const plan = planMode('moc', ownTeams('acheron', 'firefly-lingsha'));
    expect(ids(plan)).toEqual(['firefly-lingsha', 'acheron', undefined]);
    expect(plan[0].pick!.reason).toBe('guide');
    expect(plan[1].pick!.reason).toBe('element');
  });

  it('fills the normal fights before Starward, even against the guide', () => {
    expect(
      ids(planMode('moc', ownTeams('silver-wolf', 'firefly-lingsha'))),
    ).toEqual(['firefly-lingsha', 'silver-wolf', undefined]);
  });

  it('sends Ellen where the guide does, next to other full teams', () => {
    const plan = planMode('aa', ownTeams('ellen', 'archer', 'silver-wolf'));
    expect(ids(plan).slice(0, 3)).toEqual(['archer', 'ellen', 'silver-wolf']);
  });

  it('sends a matching element to the second boss before Starward', () => {
    const plan = planMode(
      'as',
      ownTeams('castorice', 'firefly-lingsha', 'silver-wolf'),
    );
    expect(ids(plan)).toEqual(['castorice', 'firefly-lingsha', 'silver-wolf']);
  });

  it('keeps pets away from Knight 2', () => {
    const plan = ids(planMode('aa', ownTeams('castorice', 'saber')));
    expect(plan[0]).toBe('castorice');
    expect(plan[1]).toBe('saber');
  });

  it('lets the King take a team that already won', () => {
    expect(ids(planMode('aa', ownTeams('evanescia')))).toEqual([
      undefined,
      undefined,
      'evanescia',
      'evanescia',
    ]);
  });

  it('counts the Trailblazer once, whatever the Path', () => {
    const plan = planMode(
      'moc',
      ownTeams('firefly-trailblazer', 'evanescia-trailblazer'),
    );
    expect(plan.filter((p) => p.pick)).toHaveLength(1);
  });

  it('counts March 7th once, whatever the Path', () => {
    const plan = planMode('moc', ownTeams('clara', 'himeko-nova-march-7th'));
    expect(plan.filter((p) => p.pick)).toHaveLength(1);
  });

  it('never puts one person in a team twice', () => {
    for (const { id, members } of TEAMS)
      expect(new Set(members.map(person)).size, id).toBe(4);
  });

  it('plans nothing for a new player', () => {
    expect(ids(planMode('as', own([])))).toEqual([
      undefined,
      undefined,
      undefined,
    ]);
  });
});
