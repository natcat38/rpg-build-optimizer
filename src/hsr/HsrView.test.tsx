import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HsrView from './HsrView';
import { useHsrAccount } from '../state/hsrAccount';

const click = (name: string | RegExp) =>
  userEvent.click(screen.getByRole('button', { name }));
const step = () =>
  within(
    screen.getByRole('region', {
      name: /Do This Next|What Helps Most|Nothing Urgent/,
    }),
  );
const choose = (label: string, option: string) =>
  userEvent.selectOptions(screen.getByLabelText(label), option);
const answer = (question: RegExp, label: 'Yes' | 'No') =>
  userEvent.click(
    within(screen.getByRole('group', { name: question })).getByLabelText(label),
  );

describe('HSR tab', () => {
  beforeEach(() => {
    localStorage.clear();
    useHsrAccount.setState({ characters: {}, gear: {}, lastTeam: undefined });
  });

  it('goes from a first visit to a finished character, and remembers it', async () => {
    const { unmount } = render(<HsrView />);
    await click('Pure Fiction');
    await click(/^Castorice with Cyrene/);
    expect(screen.getByRole('region', { name: 'Do This Next' })).toHaveFocus();
    await click('I Have Castorice');
    expect(screen.getByLabelText("Castorice's level")).toHaveFocus();
    await userEvent.keyboard('80');

    await click('Fill It In');
    await choose('Light cone equipped now', 'Something else');
    await choose('Do you own one of these, not in use?', 'Victory In a Blink');
    expect(
      step().getByText('Give Castorice Victory In a Blink.'),
    ).toBeVisible();
    await click('I Did This');

    await click('Fill It In');
    await answer(/bonus abilities/, 'Yes');
    await choose('Pet Skill', '6');
    await choose('Pet Talent', '4');
    await choose('Ultimate', '10');
    expect(
      step().getByText("Raise Castorice's Pet Talent to 6."),
    ).toBeVisible();
    await click('I Did This');

    await click('Fill It In');
    await answer(/Poet of Mourning Collapse/, 'Yes');
    await answer(/relic main stats match/, 'Yes');
    await click('Fill It In');
    await answer(/Serene Demesne or Arcadia/, 'No');
    await click('I Did This');

    await click('Fill It In');
    await userEvent.keyboard('104');
    await userEvent.type(screen.getByLabelText('CRIT DMG %'), '190.5');
    await userEvent.type(screen.getByLabelText('CRIT Rate %'), '60');
    await userEvent.type(screen.getByLabelText('HP'), '9100');
    expect(
      step().getByText("Bring Castorice's Speed down to under 95."),
    ).toBeVisible();
    await click('I Did This');
    const look = "Look for CRIT Rate on Castorice's relics.";
    expect(step().getByText(look)).toBeVisible();
    expect(screen.getByRole('status')).toHaveTextContent(look);
    const advice = within(
      screen.getByRole('region', {
        name: 'Relics for the Light Cone You Have',
      }),
    );
    expect(advice.getByText('With Victory In a Blink')).toBeVisible();
    expect(advice.getByText(/^Sweat Now, Cry Less: about 24%/)).toBeVisible();

    unmount();
    await useHsrAccount.persist.rehydrate();
    render(<HsrView />);
    expect(step().getByText(look)).toBeVisible();
  });

  it('lets a free light cone wait', async () => {
    useHsrAccount.setState({
      lastTeam: 'castorice',
      characters: {
        castorice: {
          level: 80,
          lightCone: 'other',
          spareLightCone: 'none',
          bonus: false,
          skills: {},
        },
      },
    });
    render(<HsrView />);
    expect(
      step().getByText('Get Victory In a Blink for Castorice.'),
    ).toBeVisible();
    await click("I Can't Get It Yet");
    expect(step().getByText(/bonus abilities\.$/)).toBeVisible();
    await click('Undo');
    expect(step().getByText(/^Get Victory/)).toBeVisible();
  });

  it('undoes a step and a removed character', async () => {
    useHsrAccount.setState({
      lastTeam: 'himeko-nova',
      characters: { sunday: { level: 70, skills: {} } },
    });
    render(<HsrView />);
    await click('I Did This');
    await click('Undo');
    expect(step().getByText('Raise Sunday from level 70 to 80.')).toBeVisible();
    await click(/^Sunday\s*Level/);
    await click("I Don't Have Sunday");
    await click('Undo');
    expect(useHsrAccount.getState().characters.sunday.level).toBe(70);
  });

  it('shows both guides on Speed, and says when there is no number', async () => {
    useHsrAccount.setState({
      lastTeam: 'silver-wolf',
      characters: { aha: { skills: {} } },
    });
    const { unmount } = render(<HsrView />);
    await click(/^Aha\s*Stats/);
    expect(screen.getByText('Prydwen: 150 or more')).toBeVisible();
    expect(screen.getByText('Icy Veins: 160 or more')).toBeVisible();
    unmount();

    useHsrAccount.setState({
      lastTeam: 'himeko-nova',
      characters: { sunday: { skills: {} } },
    });
    render(<HsrView />);
    await click(/^Sunday\s*Stats/);
    expect(screen.getByText(/no Speed number to check/)).toHaveTextContent(
      'Both guides say: 1 less than your main damage dealer.',
    );
  });

  it('says which stats to look for when the guides give no numbers', async () => {
    useHsrAccount.setState({
      lastTeam: 'firefly-asta',
      characters: { asta: { skills: {} } },
    });
    render(<HsrView />);
    await click(
      /^Asta\s*Stats.*The guides give no numbers. Look for Speed, HP%, DEF%, Effect RES/,
    );
    expect(screen.getByText(/Neither guide gives a number/)).toBeVisible();
    expect(screen.queryByText(/Copy these from/)).toBeNull();
  });

  it('lists a team without a player count, also once it is picked', async () => {
    render(<HsrView />);
    await click(/^Ellen with Hyacine.*No player count/);
    expect(useHsrAccount.getState().lastTeam).toBe('ellen-hyacine');
    await userEvent.click(screen.getByText('Change Team'));
    expect(
      screen.getByRole('button', { name: /^Ellen with Hyacine/ }),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('plans a mode, says what is missing, and opens the team', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-02T12:00') });
    useHsrAccount.setState({
      characters: Object.fromEntries(
        ['castorice', 'evernight', 'cyrene', 'hyacine'].map((k) => [
          k,
          { level: 70, skills: {} },
        ]),
      ),
    });
    const { unmount } = render(<HsrView />);
    await click('Plan Apocalyptic Shadow');
    const plan = within(
      screen.getByRole('region', { name: 'Which Mode Are You Stuck In?' }),
    );
    expect(
      plan.getByText('Raise Castorice from level 70 to 80.'),
    ).toBeVisible();
    expect(plan.getAllByText('No full team left')).toHaveLength(2);
    await click('Check Castorice with Cyrene');
    expect(useHsrAccount.getState().lastTeam).toBe('castorice');
    expect(screen.getByRole('region', { name: 'Do This Next' })).toHaveFocus();
    unmount();

    vi.setSystemTime(new Date('2027-02-08T12:00'));
    render(<HsrView />);
    await click('Plan Apocalyptic Shadow');
    expect(screen.getByText(/We have no new plan yet/)).toBeVisible();
    vi.useRealTimers();
  });
});
