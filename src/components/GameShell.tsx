/**
 * The game tabs above everything else. Each game is its own module (ADR-0029);
 * this file only decides which one is showing.
 * @packageDocumentation
 */

import { lazy, Suspense, useState } from 'react';
import { Segmented } from './ui/Segmented';
import { safeStorage } from '../state/safeStorage';

// Each game is its own download, so a WuWa visit never fetches the optimiser.
const App = lazy(() => import('./App').then((m) => ({ default: m.App })));
const WuwaView = lazy(() => import('../wuwa/WuwaView'));

const GAMES = ['WuWa', 'HSR', 'Genshin'] as const;
type Game = (typeof GAMES)[number];

const LAST_GAME = 'rpg-build-optimizer/last-game';
const PANEL_ID = 'game-panel';
const tabId = (game: Game) => `game-tab-${game}`;

/** A share link is always a Genshin build, so it beats the remembered tab.
 *  First visits open WuWa. */
function openingGame(): Game {
  const params = new URLSearchParams(window.location.search);
  if (params.has('b') || params.get('game') === 'genshin') return 'Genshin';
  const last = safeStorage.getItem(LAST_GAME);
  return GAMES.find((g) => g === last) ?? 'WuWa';
}

const LOADING = <p className="min-h-screen px-5 py-12 text-muted">Loading…</p>;

export function GameShell() {
  const [game, setGame] = useState(openingGame);
  // Once opened, Genshin stays mounted and hidden, so switching tabs does not
  // throw away a finished optimiser run.
  const [genshinOpened, setGenshinOpened] = useState(game === 'Genshin');

  function open(next: Game) {
    setGame(next);
    if (next === 'Genshin') setGenshinOpened(true);
    void safeStorage.setItem(LAST_GAME, next);
  }

  return (
    <>
      <div className="relative z-10 mx-auto max-w-3xl px-5 pt-4 lg:max-w-7xl">
        <Segmented
          options={GAMES}
          value={game}
          onChange={open}
          label="Game"
          itemId={tabId}
          controls={PANEL_ID}
          className="sm:max-w-sm"
        />
      </div>
      <div id={PANEL_ID} role="tabpanel" aria-labelledby={tabId(game)}>
        {genshinOpened && (
          <div hidden={game !== 'Genshin'}>
            <Suspense fallback={LOADING}>
              <App />
            </Suspense>
          </div>
        )}
        {game === 'WuWa' && (
          <Suspense fallback={LOADING}>
            <WuwaView />
          </Suspense>
        )}
        {game === 'HSR' && (
          <main className="relative z-10 mx-auto max-w-3xl px-5 py-12 lg:max-w-7xl">
            <h1 className="font-display text-3xl font-bold text-paper">
              HSR is coming soon
            </h1>
            <p className="mt-2 text-muted">
              It will work the same way as the WuWa tab.
            </p>
          </main>
        )}
      </div>
    </>
  );
}
