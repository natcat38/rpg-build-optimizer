import { describe, it, expect, beforeEach } from 'vitest';
import { useHsrAccount } from './hsrAccount';

const KEY = 'rpg-build-optimizer/hsr-account';
const load = async (state: unknown) => {
  localStorage.setItem(KEY, JSON.stringify({ state, version: 1 }));
  await useHsrAccount.persist.rehydrate();
  return useHsrAccount.getState();
};

describe('saved HSR answers', () => {
  beforeEach(() => load({}));

  it('survive a reload', async () => {
    const answers = {
      level: 80,
      lightCone: 'Time Waits for No One', // off-Path, but a guide lists it
      bonus: true,
      skills: { memoSkill: 6 },
    };
    const gear = {
      relics: { set: false },
      ornaments: {},
      speed: 94,
      stats: { 'CRIT Rate': 61.3 },
      body: 'CRIT DMG' as const,
    };
    useHsrAccount.getState().setCharacter('castorice', answers);
    useHsrAccount.getState().setGear('castorice', gear);
    useHsrAccount.getState().setTeam('castorice');
    const { state } = JSON.parse(localStorage.getItem(KEY)!);
    const back = await load(state);
    expect(back.characters.castorice).toEqual(answers);
    expect(back.gear.castorice).toEqual(gear);
    expect(back.lastTeam).toBe('castorice');
  });

  it('blank only the answers that no longer fit', async () => {
    const back = await load({
      characters: {
        castorice: {
          level: 90,
          lightCone: 'Sneering', // wrong Path
          spareLightCone: 'none',
          skills: { memoSkill: 7, ultimate: 7, dance: 3 },
        },
        nobody: { level: 80 },
        cyrene: null,
      },
      gear: {
        castorice: {
          relics: 'yes',
          speed: -4,
          stats: { HP: -1, ATK: 'lots', dance: 5 },
          body: 'Speed',
        },
        gone: {},
      },
      lastTeam: 'gone',
    });
    expect(back.characters).toEqual({
      castorice: { spareLightCone: 'none', skills: { ultimate: 7 } },
      cyrene: { skills: {} },
    });
    expect(back.gear).toEqual({ castorice: { relics: {}, ornaments: {} } });
    expect(back.lastTeam).toBeUndefined();
  });

  it.each([null, 'junk', { characters: 3, gear: [] }])(
    'start empty from %j',
    async (state) => {
      expect((await load(state)).characters).toEqual({});
    },
  );
});
