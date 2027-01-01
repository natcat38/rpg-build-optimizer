import { useState } from 'react';
import { cn } from '../components/ui/cn';
import { Disclosure } from '../components/ui/Disclosure';
import { SourceLink } from '../components/ui/SourceLink';
import { MODES, TEAMS } from './data';
import { isOutOfDate, lineup, type Account } from './rank';
import type { ModeKey, Team } from './types';
import { and, longDate, nameOf } from './words';

const MODE_KEYS = Object.keys(MODES) as ModeKey[];

const NEW_TEAMS = TEAMS.filter((t) => t.source);

/** Most used first, then the ones too new to be counted. */
const teamsIn = (mode: ModeKey) => [
  ...TEAMS.filter((t) => t.usage[mode]).sort(
    (a, b) => b.usage[mode]! - a.usage[mode]!,
  ),
  ...NEW_TEAMS,
];

function TeamList({
  account,
  selected,
  onPick,
}: {
  account: Account;
  selected?: Team;
  onPick: (id: string) => void;
}) {
  const [modeKey, setModeKey] = useState<ModeKey>(
    MODE_KEYS.find((k) => selected?.usage[k]) ?? MODE_KEYS[0],
  );
  const mode = MODES[modeKey];
  return (
    <>
      <div
        role="group"
        aria-label="Game mode"
        className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
      >
        {MODE_KEYS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === modeKey}
            onClick={() => setModeKey(k)}
            className={cn(
              'touch-target rounded-lg border px-3 py-2 text-sm font-semibold text-paper focus-ring transition-colors',
              k === modeKey
                ? 'border-accent/60 bg-accent/10'
                : 'border-white/10 hover:border-white/25',
            )}
          >
            {MODES[k].name}
          </button>
        ))}
      </div>
      <p className="mt-3 max-w-prose text-sm text-muted">
        {isOutOfDate(mode) &&
          `Out of date: this list is from a season that ended on ${longDate(mode.endsOn)}. `}
        The most used teams in {mode.name}, {mode.season}, among{' '}
        {mode.sample.toLocaleString('en-GB')} players, counted{' '}
        {longDate(mode.source.updatedOn)}.{' '}
        <SourceLink
          href={mode.source.url}
          className="rounded-sm underline underline-offset-2 focus-ring hover:text-paper"
        >
          {mode.source.name}
        </SourceLink>
      </p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {teamsIn(modeKey).map((team) => {
          const members = lineup(team, account);
          const missing = members.filter((m) => !m.owned).map(nameOf);
          return (
            <li key={team.id}>
              <button
                type="button"
                aria-pressed={team === selected}
                onClick={() => onPick(team.id)}
                className={cn(
                  'h-full touch-target w-full rounded-xl border p-4 text-left focus-ring transition-colors',
                  team === selected
                    ? 'border-accent/60 bg-accent/10'
                    : 'border-white/10 bg-surface-700/60 hover:border-white/25',
                )}
              >
                <span className="block font-semibold text-paper">
                  {team.name}
                </span>
                <span className="block text-sm text-muted">
                  {members.map(nameOf).join(', ')}
                </span>
                <span className="mt-1 block text-sm text-muted">
                  {team.usage[modeKey]
                    ? `Used by ${team.usage[modeKey]}% of players`
                    : `New, so no player count yet. From ${team.source!.name}`}
                </span>
                {missing.length < members.length && (
                  <span className="mt-1 block text-sm text-paper/85">
                    {missing.length
                      ? `You are missing ${and(missing)}`
                      : 'You have everyone'}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** Every team, one game mode at a time. Folded away once a team is picked, so
 *  the checklist is not pushed off the screen. */
export function TeamPicker(props: {
  account: Account;
  selected?: Team;
  onPick: (id: string) => void;
}) {
  const { account, selected } = props;
  return (
    <section aria-labelledby="hsr-teams">
      <h2 id="hsr-teams" className="font-display text-xl font-bold text-paper">
        {selected ? 'Your Team' : 'Pick a Team'}
      </h2>
      {selected ? (
        <>
          <p className="mt-1 font-semibold text-paper">{selected.name}</p>
          <p className="text-sm text-muted">
            {lineup(selected, account).map(nameOf).join(', ')}
          </p>
          <Disclosure label="Change Team" size="md" tone="flux">
            <TeamList {...props} />
          </Disclosure>
        </>
      ) : (
        <TeamList {...props} />
      )}
    </section>
  );
}
