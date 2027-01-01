import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { GameShell } from './GameShell';

// The shell only decides which game shows. App has its own tests; this stand-in
// holds a piece of state so "switching away keeps it" can be observed.
vi.mock('./App', () => ({
  App: function FakeApp() {
    const [n, setN] = useState(0);
    return <button onClick={() => setN(n + 1)}>Genshin runs: {n}</button>;
  },
}));

const selected = () => screen.getByRole('tab', { selected: true }).textContent;
const open = (url: string) => {
  window.history.pushState({}, '', url);
  return render(<GameShell />);
};

vi.mock('../wuwa/WuwaView', () => ({ default: () => <p>WuWa screen</p> }));
vi.mock('../hsr/HsrView', () => ({ default: () => <p>HSR screen</p> }));

describe('GameShell', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  it('lists WuWa, HSR and Genshin, and opens WuWa on a first visit', async () => {
    open('/');
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual([
      'WuWa',
      'HSR',
      'Genshin',
    ]);
    expect(selected()).toBe('WuWa');
    expect(await screen.findByText('WuWa screen')).toBeVisible();
  });

  it('reopens the last tab used', async () => {
    const { unmount } = open('/');
    await userEvent.click(screen.getByRole('tab', { name: 'HSR' }));
    unmount();
    open('/');
    expect(selected()).toBe('HSR');
    expect(await screen.findByText('HSR screen')).toBeVisible();
  });

  it.each(['/?b=anything', '/?game=genshin'])(
    'opens Genshin for %s without forgetting the last tab',
    (url) => {
      localStorage.setItem('rpg-build-optimizer/last-game', 'HSR');
      const { unmount } = open(url);
      expect(selected()).toBe('Genshin');
      unmount();
      open('/');
      expect(selected()).toBe('HSR');
    },
  );

  it('ignores a saved tab that is not a game', () => {
    localStorage.setItem('rpg-build-optimizer/last-game', 'Tetris');
    open('/');
    expect(selected()).toBe('WuWa');
  });

  it('keeps Genshin state while another tab is open', async () => {
    open('/?game=genshin');
    await userEvent.click(await screen.findByText('Genshin runs: 0'));
    await userEvent.click(screen.getByRole('tab', { name: 'WuWa' }));
    expect(screen.getByText('Genshin runs: 1')).not.toBeVisible();
    await userEvent.click(screen.getByRole('tab', { name: 'Genshin' }));
    expect(screen.getByText('Genshin runs: 1')).toBeVisible();
  });

  it('does not mount Genshin until it is opened', async () => {
    open('/');
    expect(screen.queryByText(/Genshin runs/)).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Genshin' }));
    expect(await screen.findByText('Genshin runs: 0')).toBeVisible();
  });

  it('names the panel after the selected tab', async () => {
    open('/');
    await userEvent.click(screen.getByRole('tab', { name: 'HSR' }));
    expect(screen.getByRole('tabpanel', { name: 'HSR' })).toBeVisible();
  });
});
