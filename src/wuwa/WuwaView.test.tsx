import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WuwaView from './WuwaView';
import { useWuwaAccount } from '../state/wuwaAccount';

const click = (name: string | RegExp) =>
  userEvent.click(screen.getByRole('button', { name }));
const step = () =>
  within(
    screen.getByRole('region', { name: /Do This Next|What Helps Most Now/ }),
  );
const choose = (label: string, option: string) =>
  userEvent.selectOptions(screen.getByLabelText(label), option);

describe('WuWa tab', () => {
  afterEach(() => void vi.useRealTimers());
  beforeEach(() => {
    localStorage.clear();
    useWuwaAccount.setState({
      characters: {},
      gear: {},
      swaps: {},
      lastTeam: undefined,
    });
  });

  it('goes from a first visit to a finished team, and remembers it', async () => {
    const { unmount } = render(<WuwaView />);
    await click(/^Hsin Unison team/);
    expect(
      step().getByText('Tell us who you have on this team.'),
    ).toBeVisible();

    // "I have" opens the level question with the cursor already in it.
    await click('I Have Hsin');
    expect(screen.getByLabelText("Hsin's level")).toHaveFocus();
    await userEvent.keyboard('80');
    await click('Fill It In');
    expect(screen.getByLabelText('Weapon equipped now')).toHaveFocus();
    await choose('Weapon equipped now', 'Something else');
    await choose('Do you own one of these, not in use?', 'Augment');
    expect(step().getByText('Give Hsin Augment.')).toBeVisible();
    await click('I Did This');

    await click('Fill It In');
    await choose('Forte Circuit', '6');
    await choose('Resonance Liberation', '6');
    await choose('Intro Skill', '4');
    expect(step().getByText("Raise Hsin's Intro Skill to 6.")).toBeVisible();
    await click('I Did This');
    expect(
      step().getByText("Raise Hsin's top three skills to 8."),
    ).toBeVisible();
    await click('I Did This');
    await click('I Did This');

    await click('Fill It In');
    await userEvent.click(screen.getAllByLabelText('No')[0]);
    expect(
      step().getByText('Switch Hsin to the Heart of Sworn Vigil echo set.'),
    ).toBeVisible();
    await click('I Did This');
    expect(step().getByText('Raise Hsin from level 80 to 90.')).toBeVisible();
    await click('I Did This');
    expect(step().getByText('This team is in good shape.')).toBeVisible();
    expect(screen.getByRole('status')).toHaveTextContent('in good shape');

    unmount();
    await useWuwaAccount.persist.rehydrate();
    render(<WuwaView />);
    expect(step().getByText('This team is in good shape.')).toBeVisible();
  });

  it('undoes the last step, and a removed character', async () => {
    useWuwaAccount.setState({
      lastTeam: 'hsin-unison',
      characters: { hsin: { level: 70, skills: {} } },
    });
    render(<WuwaView />);
    await click('I Did This');
    await click('Undo');
    expect(step().getByText('Raise Hsin from level 70 to 80.')).toBeVisible();

    await click(/^Hsin\s*Level/);
    await click("I Don't Have Hsin");
    expect(screen.getByRole('button', { name: 'I Have Hsin' })).toBeVisible();
    await click('Undo');
    expect(useWuwaAccount.getState().characters.hsin.level).toBe(70);
  });

  it('turns typed stats into echo and weapon advice', async () => {
    const top = { forte: 10, liberation: 10, intro: 10 };
    useWuwaAccount.setState({
      lastTeam: 'hsin-unison',
      characters: { hsin: { level: 90, weapon: 'Augment', skills: top } },
      gear: { 'hsin-unison': { set: true, mainStats: true } },
    });
    render(<WuwaView />);
    expect(step().getByText('This team is in good shape.')).toBeVisible();
    await click(/^Hsin\s*Stats/);
    await userEvent.type(screen.getByLabelText('CRIT Rate %'), '60.5');
    await userEvent.type(screen.getByLabelText('CRIT DMG %'), '9999');
    expect(screen.getByText('Between 100 and 600.')).toBeVisible();
    await userEvent.clear(screen.getByLabelText('CRIT DMG %'));
    await userEvent.type(screen.getByLabelText('CRIT DMG %'), '270.5');
    await userEvent.type(screen.getByLabelText('Energy Regen %'), '130');
    await choose('Main stat on the 4-cost echo', 'CRIT DMG');
    expect(useWuwaAccount.getState().characters.hsin.critRate).toBe(60.5);
    expect(
      step().getByText('Find an echo with more CRIT Rate for Hsin.'),
    ).toBeVisible();
    const worth = within(
      screen.getByRole('region', { name: 'What Each Upgrade Is Worth' }),
    );
    expect(worth.getByText(/keep your main stat/)).toBeVisible();
    expect(worth.getByText(/15% more than you need/)).toBeVisible();
    expect(worth.getByText('Blooming Jadehaven')).toBeVisible();
  });

  it('ignores a level the game does not have', async () => {
    useWuwaAccount.setState({
      lastTeam: 'hsin-unison',
      characters: { hsin: { skills: {} } },
    });
    render(<WuwaView />);
    await click('Fill It In');
    await userEvent.keyboard('95x');
    expect(screen.getByLabelText("Hsin's level")).toHaveValue('9');
    await userEvent.clear(screen.getByLabelText("Hsin's level"));
    expect(step().getByText("Tell us Hsin's level.")).toBeVisible();
  });

  it('shows where the guides differ, and links both', async () => {
    useWuwaAccount.setState({
      lastTeam: 'hsin-unison',
      characters: { suoming: { level: 80, skills: {} } },
    });
    render(<WuwaView />);
    await click(/^Suoming\s*Skills/);
    expect(screen.getByText('Guides disagree on the rest:')).toBeVisible();
    expect(screen.queryByLabelText('Resonance Liberation')).toBeNull();
    await userEvent.click(screen.getByText('Why?'));
    for (const name of [/^Prydwen\s*\(opens/, /^Mobalytics\s*\(opens/])
      expect(step().getByRole('link', { name })).toBeVisible();
  });

  it('swaps a teammate for another who fits, and remembers it', async () => {
    useWuwaAccount.setState({
      lastTeam: 'aemeath-rupture',
      characters: { anna: { level: 70, skills: {} }, lynae: { skills: {} } },
    });
    const { unmount } = render(<WuwaView />);
    expect(step().getByText('Raise Anna from level 70 to 80.')).toBeVisible();
    await click('Use Lynae');
    expect(step().getByText("Tell us Lynae's level.")).toBeVisible();
    unmount();
    await useWuwaAccount.persist.rehydrate();
    render(<WuwaView />);
    expect(screen.getByRole('button', { name: 'Use Anna' })).toBeVisible();
  });

  describe('mode plan', () => {
    const owned = (...keys: string[]) =>
      useWuwaAccount.setState({
        characters: Object.fromEntries(keys.map((k) => [k, { skills: {} }])),
      });

    it('gives a team per half, and opens one with the same teammates', async () => {
      vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-10') });
      owned(
        'hiyuki',
        'lucilla',
        'lynae',
        'suisui',
        'aemeath',
        'anna',
        'mornye',
      );
      // The player's own pick wins over the guide's first choice.
      useWuwaAccount.getState().setSwap('aemeath-rupture', 1, 'lynae');
      render(<WuwaView />);
      await click('Whimpering Wastes');
      expect(screen.getAllByText('Hiyuki, Lucilla, Suisui')[0]).toBeVisible();
      await click('Check the Aemeath Tune Rupture team');
      expect(useWuwaAccount.getState().lastTeam).toBe('aemeath-rupture');
      await waitFor(() =>
        expect(
          screen.getByRole('region', { name: 'Do This Next' }),
        ).toHaveFocus(),
      );
      expect(
        screen.getByRole('button', { name: /^Aemeath Tune Rupture team/ }),
      ).toHaveTextContent('Aemeath, Lynae, Mornye');
    });

    it('says what to do with nobody, and when the season is over', async () => {
      vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-19') });
      render(<WuwaView />);
      await click('Endstate Matrix');
      expect(screen.getByText(/Pick a team below first/)).toBeVisible();
      await click('Whimpering Wastes');
      expect(
        screen.getByText(/That season ended on 18 January 2027/),
      ).toBeVisible();
    });
  });
});
