import { cn } from '../components/ui/cn';
import { Disclosure } from '../components/ui/Disclosure';
import { SourceLink } from '../components/ui/SourceLink';
import { TEAMS } from './data';
import { lineup, orderTeams, outOfDate, type Account } from './rank';
import type { Team } from './types';
import { longDate, nameOf } from './words';

/** Every team, or the picked one with the rest folded away. */
export function TeamPicker({
  account,
  selected,
  onPick,
}: {
  account: Account;
  selected?: string;
  onPick: (id: string) => void;
}) {
  const [{ source, gameVersion }] = TEAMS;
  // Swedish dates are YYYY-MM-DD, in the player's own time zone.
  const today = new Date().toLocaleDateString('sv-SE');
  const ordered = orderTeams(TEAMS, account, today);
  const cards = (teams: Team[]) => (
    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {teams.map((team) => {
        const members = lineup(team, account);
        const missing = members.filter((m) => !m.owned).map(nameOf);
        return (
          <button
            key={team.id}
            type="button"
            aria-pressed={team.id === selected}
            onClick={() => onPick(team.id)}
            className={cn(
              'touch-target w-full rounded-xl border p-4 text-left focus-ring transition-colors',
              team.id === selected
                ? 'border-accent/60 bg-accent/10'
                : 'border-white/10 bg-surface-700/60 hover:border-white/25',
            )}
          >
            <span className="block font-semibold text-paper">{team.name}</span>
            <span className="block text-sm text-muted">
              {members.map(nameOf).join(', ')}
            </span>
            {team.tower && (
              <span className="block text-sm text-muted">
                Tower of Adversity: {team.tower}
              </span>
            )}
            {team.wastes && (
              <span className="block text-sm text-muted">
                Whimpering Wastes: {team.wastes}
              </span>
            )}
            {outOfDate(team, today) && (
              <span className="text-warning mt-1 block text-sm">
                Out of date (version {team.gameVersion})
              </span>
            )}
            {missing.length < members.length && (
              <span className="mt-1 block text-sm text-paper/85">
                {missing.length
                  ? `You are missing ${missing.join(' and ')}`
                  : 'You have everyone'}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
  return (
    <section aria-labelledby="wuwa-teams">
      <h2 id="wuwa-teams" className="font-display text-xl font-bold text-paper">
        {selected ? 'Your Team' : 'Pick a Team'}
      </h2>
      {selected ? (
        <>
          {cards(ordered.filter((t) => t.id === selected))}
          {/* A new pick closes it again. */}
          <Disclosure
            key={selected}
            label="Change Team"
            size="md"
            className="mt-2"
          >
            {cards(ordered.filter((t) => t.id !== selected))}
          </Disclosure>
        </>
      ) : (
        cards(ordered)
      )}
      <p className="mt-2 text-xs text-muted">
        T0 is the best group and T0.5 is next. Expert opinion, version{' '}
        {gameVersion}, updated {longDate(source.updatedOn)}.{' '}
        <SourceLink
          href={source.url}
          className="rounded-sm underline underline-offset-2 focus-ring hover:text-paper"
        >
          {source.name}
        </SourceLink>
      </p>
    </section>
  );
}
