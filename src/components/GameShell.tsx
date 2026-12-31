/**
 * The game tabs above everything else. Each game is its own module (ADR-0029);
 * this file only decides which one is showing.
 * @packageDocumentation
 */

import { useState } from 'react';
import { App } from './App';
import { Segmented } from './ui/Segmented';
import { safeStorage } from '../state/safeStorage';

const GAMES = ['WuWa', 'HSR', 'Genshin'] as const;
type Game = (typeof GAMES)[number];

const LAST_GAME = 'rpg-build-optimizer/last-game';
const PANEL_ID = 'game-panel';
const tabId = (game: Game) => `game-tab-${game}`;

/** A share link is always a Genshin build, so it beats the remembered tab.
 *  First visits open Genshin while it is the only game with a screen; the WuWa
 *  screen makes WuWa the default. */
function openingGame(): Game {
  const params = new URLSearchParams(window.location.search);
  if (params.has('b') || params.get('game') === 'genshin') return 'Genshin';
  const last = safeStorage.getItem(LAST_GAME);
  return GAMES.find((g) => g === last) ?? 'Genshin';
}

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
            <App />
          </div>
        )}
        {game !== 'Genshin' && (
          <main className="relative z-10 mx-auto max-w-3xl px-5 py-12 lg:max-w-7xl">
            <h1 className="font-display text-3xl font-bold text-paper">
              {game} is coming soon
            </h1>
            <p className="mt-2 text-muted">
              Only Genshin works for now. WuWa is next, then HSR.
            </p>
          </main>
        )}
      </div>
    </>
  );
}
