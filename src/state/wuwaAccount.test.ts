import { describe, it, expect, beforeEach } from 'vitest';
import { useWuwaAccount } from './wuwaAccount';

const KEY = 'rpg-build-optimizer/wuwa-account';
const load = async (state: unknown) => {
  localStorage.setItem(KEY, JSON.stringify({ state, version: 1 }));
  await useWuwaAccount.persist.rehydrate();
  return useWuwaAccount.getState();
};

describe('saved WuWa answers', () => {
  beforeEach(() => load({}));

  it('survive a reload', async () => {
    const answers = { level: 80, weapon: 'Augment', skills: { forte: 6 } };
    useWuwaAccount.getState().setCharacter('hsin', answers);
    useWuwaAccount.getState().setGear('hsin-unison', { set: false });
    useWuwaAccount.getState().setTeam('hsin-unison');
    const { state } = JSON.parse(localStorage.getItem(KEY)!);
    const back = await load(state);
    expect(back.characters.hsin).toEqual(answers);
    expect(back.gear['hsin-unison']).toEqual({ set: false });
    expect(back.lastTeam).toBe('hsin-unison');
  });

  it('blank only the answers that no longer fit', async () => {
    const back = await load({
      characters: {
        hsin: {
          level: 400,
          weapon: 'Red Spring', // a sword
          spareWeapon: 'none',
          skills: { forte: 11, intro: 7, dance: 3 },
          critRate: 60.5,
          critDmg: 9000,
          energyRegen: '130',
        },
        nobody: { level: 80 },
        suoming: null,
      },
      gear: {
        'hsin-unison': {
          set: 'yes',
          mainStats: true,
          wearing: 'Junk',
          cost4: 'CRIT DMG',
        },
        gone: {},
      },
      lastTeam: 'gone',
    });
    expect(back.characters).toEqual({
      hsin: { spareWeapon: 'none', skills: { intro: 7 }, critRate: 60.5 },
      suoming: { skills: {} },
    });
    expect(back.gear).toEqual({
      'hsin-unison': { mainStats: true, cost4: 'CRIT DMG' },
    });
    expect(back.lastTeam).toBeUndefined();
  });

  it.each([null, 'junk', { characters: 3, gear: [] }])(
    'start empty from %j',
    async (state) => {
      expect((await load(state)).characters).toEqual({});
    },
  );

  it('forget a removed character and their gear only', () => {
    const s = useWuwaAccount.getState();
    s.setCharacter('hsin', { skills: {} });
    s.setCharacter('suoming', { skills: {} });
    s.setGear('hsin-unison', { set: true });
    s.setGear('suoming-unison', { set: true });
    s.removeCharacter('hsin');
    const now = useWuwaAccount.getState();
    expect(Object.keys(now.characters)).toEqual(['suoming']);
    expect(Object.keys(now.gear)).toEqual(['suoming-unison']);
  });
});
