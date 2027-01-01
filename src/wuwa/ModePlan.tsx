import { useState } from 'react';
import { SourceLink } from '../components/ui/SourceLink';
import { CHARACTERS } from './data';
import { MODES, planMode, ready, sharedWeapons, type Planned } from './modes';
import { firstStep, type Account } from './rank';
import { describe, longDate, nameOf, weakWeapon } from './words';

/** Pick the mode you are stuck in, get a team for each fight. */
export function ModePlan({
  account,
  onOpen,
}: {
  account: Account;
  onOpen: (planned: Planned) => void;
}) {
  const [id, setId] = useState<string>();
  const mode = MODES.find((m) => m.id === id);
  const today = new Date().toLocaleDateString('sv-SE');
  const over = mode && today > mode.endsOn;
  const plan = mode && !over ? planMode(mode, account) : [];
  const shared = mode?.id === 'matrix' ? sharedWeapons(plan) : [];
  return (
    <section aria-labelledby="wuwa-modes">
      <h2 id="wuwa-modes" className="font-display text-xl font-bold text-paper">
        Which Mode Are You Stuck In?
      </h2>
      <div className="mt-3 flex flex-wrap gap-3">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={m.id === id}
            onClick={() => setId(m.id)}
            className={m.id === id ? 'btn-primary' : 'btn-ghost'}
          >
            {m.name}
          </button>
        ))}
      </div>
      {mode && over && (
        <p className="mt-3 text-amber">
          That season ended on {longDate(mode.endsOn)}. We have no new plan yet.
        </p>
      )}
      {mode && !over && (
        <>
          <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 text-paper/85">
            {mode.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {plan.map((p) => {
              const missing = p.members.flatMap((m) => [
                ...(ready(m) ? [] : [describe(m, firstStep(m)).action]),
                ...weakWeapon(m),
              ]);
              return (
                <li
                  key={p.fight.name}
                  className="flex flex-col rounded-xl border border-white/10 bg-surface-700/60 p-4"
                >
                  <h3 className="text-sm font-semibold text-accent-bright">
                    {p.fight.name}
                  </h3>
                  <p className="font-semibold text-paper">
                    {p.members.map(nameOf).join(', ')}
                  </p>
                  <p className="text-sm text-muted">
                    Equip: {mode.picks[p.team.id]}
                  </p>
                  <p className="mt-1 text-sm text-paper/85">
                    {p.fight.note}{' '}
                    {missing.length ? 'Still missing:' : 'Builds are done.'}
                  </p>
                  <ul className="mb-3 list-disc pl-5 text-sm text-paper/85">
                    {missing.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="mt-auto btn-ghost self-start"

                    onClick={() => onOpen(p)}
                  >
                    Check the {p.team.name}
                  </button>
                </li>
              );
            })}
          </ol>
          {plan.length < mode.fights.length && (
            <p className="mt-3 max-w-prose text-paper/85">
              {plan.length
                ? `Nobody is left for ${mode.fights
                    .slice(plan.length)
                    .map((f) => f.name)
                    .join(', ')}.`
                : 'Pick a team below first, and tell us who you have.'}
            </p>
          )}
          {shared.map(([weapon, keys]) => (
            <p key={weapon} className="mt-3 text-amber">
              {keys.map((k) => CHARACTERS[k].name).join(' and ')} both use{' '}
              {weapon}. You need two.
            </p>
          ))}
          <p className="mt-3 max-w-prose text-xs text-muted">
            Season ends {longDate(mode.endsOn)}. From{' '}
            {mode.sources.map(([name, page]) => (
              <span key={page}>
                <SourceLink
                  href={`https://game8.co/games/Wuthering-Waves/archives/${page}`}
                  className="rounded-sm underline underline-offset-2 focus-ring hover:text-paper"
                >
                  {name}
                </SourceLink>
                ,{' '}
              </span>
            ))}
            and Prydwen. A plan to try, not a promised clear.
          </p>
        </>
      )}
    </section>
  );
}
