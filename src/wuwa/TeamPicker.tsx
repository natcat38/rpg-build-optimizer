import { cn } from '../components/ui/cn';
import { SourceLink } from '../components/ui/SourceLink';
import { TEAMS } from './data';
import { lineup, type Account } from './rank';
import { longDate, nameOf } from './words';

export function TeamPicker({
  account,
  selected,
  onPick,
}: {
  account: Account;
  selected?: string;
  onPick: (id: string) => void;
}) {
  return (
    <section aria-labelledby="wuwa-teams">
      <h2 id="wuwa-teams" className="font-display text-xl font-bold text-paper">
        {selected ? 'Your Team' : 'Pick a Team'}
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TEAMS.map((team) => {
          const members = lineup(team, account);
          const missing = members.filter((m) => !m.owned).map(nameOf);
          return (
            <div key={team.id} className="space-y-2">
              <button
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
                <span className="block font-semibold text-paper">
                  {team.name}
                </span>
                <span className="block text-sm text-muted">
                  {members.map(nameOf).join(', ')}
                </span>
                {missing.length < members.length && (
                  <span className="mt-1 block text-sm text-paper/85">
                    {missing.length
                      ? `You are missing ${missing.join(' and ')}`
                      : 'You have everyone'}
                  </span>
                )}
              </button>
              <p className="text-xs text-muted">
                Expert opinion: {team.rating} for {team.mode}, version{' '}
                {team.gameVersion}, updated {longDate(team.source.updatedOn)}.{' '}
                <SourceLink
                  href={team.source.url}
                  className="rounded-sm underline underline-offset-2 focus-ring hover:text-paper"
                >
                  {team.source.name}
                </SourceLink>
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
