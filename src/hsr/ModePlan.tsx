import { useState } from 'react';
import { SourceLink } from '../components/ui/SourceLink';
import { MODES } from './data';
import { MODE_PLANS, planMode, type Planned, type Reason } from './modes';
import { firstStep, isOutOfDate, type Account } from './rank';
import type { ModeKey } from './types';
import { and, describe, longDate, nameOf, weakCone } from './words';

const WHY: Record<Reason, string> = {
  guide: 'The guide names this damage dealer here.',
  element: 'The main damage dealer hits a weakness.',
  popular: 'No clear match, so this is the most used team you have left.',
};

function FightCard({
  fight,
  pick,
  onOpen,
}: Planned & { onOpen: (teamId: string) => void }) {
  const missing = (pick?.members ?? []).flatMap((m) => {
    const step = firstStep(m);
    return [
      ...(step.kind === 'small' ? [] : [describe(m, step).action]),
      ...weakCone(m),
    ];
  });
  return (
    <li className="flex flex-col rounded-xl border border-white/10 bg-surface-700/60 p-4">
      <h3 className="text-sm font-semibold text-accent-bright">
        {fight.name}: {fight.boss}
      </h3>
      <p className="text-sm text-muted">Bring {and(fight.weak)}.</p>
      <p className="mt-1 font-semibold text-paper">
        {pick ? pick.members.map(nameOf).join(', ') : 'No full team left'}
      </p>
      <p className="mt-1 text-sm text-paper/85">
        {pick && WHY[pick.reason]} {fight.note}
      </p>
      {pick && (
        <>
          <p className="mt-1 text-sm text-paper/85">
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
            onClick={() => onOpen(pick.team.id)}
          >
            Check {pick.team.name}
          </button>
        </>
      )}
    </li>
  );
}

/** Pick the mode you are stuck in, get a team for each fight. */
export function ModePlan({
  account,
  onOpen,
}: {
  account: Account;
  onOpen: (teamId: string) => void;
}) {
  const [key, setKey] = useState<ModeKey>();
  const mode = key && MODE_PLANS[key];
  const over = mode && isOutOfDate(mode);
  const plan = key && !over ? planMode(key, account) : [];
  return (
    <section aria-labelledby="hsr-modes">
      <h2 id="hsr-modes" className="font-display text-xl font-bold text-paper">
        Which Mode Are You Stuck In?
      </h2>
      <div className="mt-3 flex flex-wrap gap-3">
        {(Object.keys(MODE_PLANS) as ModeKey[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === key}
            onClick={() => setKey(k)}
            className={k === key ? 'btn-primary' : 'btn-ghost'}
          >
            Plan {MODES[k].name}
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
          {plan.some((p) => p.pick) ? (
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {plan.map((p) => (
                <FightCard key={p.fight.name} {...p} onOpen={onOpen} />
              ))}
            </ol>
          ) : (
            <p className="mt-3 max-w-prose text-paper/85">
              You have no full team saved yet. Pick a team below and tell us who
              you have.
            </p>
          )}
          <p className="mt-3 max-w-prose text-xs text-muted">
            Season ends {longDate(mode.endsOn)}. Bosses and weaknesses from{' '}
            <SourceLink
              href={mode.source.url}
              className="rounded-sm underline underline-offset-2 focus-ring hover:text-paper"
            >
              {mode.source.name}
            </SourceLink>
            , updated {longDate(mode.source.updatedOn)}. A plan to try, not a
            promised clear.
          </p>
        </>
      )}
    </section>
  );
}
