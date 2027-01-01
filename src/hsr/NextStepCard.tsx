import type { RefObject } from 'react';
import { Disclosure } from '../components/ui/Disclosure';
import { SourceLink } from '../components/ui/SourceLink';
import { LEVELLING_SOURCE, SKILL_SOURCE } from './data';
import type { Member, Step } from './rank';
import { describe, longDate, nameOf } from './words';

const LINK =
  'rounded-sm text-flux-bright underline underline-offset-2 focus-ring';

/** The one thing to do. `next` is missing while the player has nobody on the
 *  team. */
export function NextStepCard({
  next,
  cardRef,
  onDone,
  onFill,
  onLater,
  onUndo,
}: {
  next: { member: Member; step: Step } | undefined;
  cardRef: RefObject<HTMLElement | null>;
  onDone: () => void;
  onFill: () => void;
  /** Only for a light cone that can wait. */
  onLater?: () => void;
  onUndo?: () => void;
}) {
  const words = next && describe(next.member, next.step);
  const kind = next?.step.kind;
  return (
    <section
      ref={cardRef}
      tabIndex={-1}
      aria-labelledby="hsr-next"
      className="scroll-mt-4 rounded-2xl border border-accent/50 bg-accent/10 p-5 focus-ring sm:p-6"
    >
      <h2 id="hsr-next" className="text-sm font-semibold text-accent-bright">
        {kind === 'small'
          ? 'Nothing Urgent'
          : kind === 'stat'
            ? 'What Helps Most Now'
            : 'Do This Next'}
      </h2>
      <p className="mt-1 font-display text-2xl font-bold text-pretty text-paper sm:text-3xl">
        {words?.action ?? 'Tell us who you have on this team.'}
      </p>
      {words?.hint.map((line) => (
        <p key={line} className="mt-1 text-paper/85">
          {line}
        </p>
      ))}
      {(next || onUndo) && (
        <div className="mt-4 flex flex-wrap gap-3">
          {kind && kind !== 'small' && (
            <button
              type="button"
              className="btn-primary"
              onClick={kind === 'ask' || kind === 'stat' ? onFill : onDone}
            >
              {kind === 'ask'
                ? 'Fill It In'
                : kind === 'stat'
                  ? 'Update the Numbers'
                  : 'I Did This'}
            </button>
          )}
          {onLater && (
            <button type="button" className="btn-ghost" onClick={onLater}>
              I Can't Get It Yet
            </button>
          )}
          {onUndo && (
            <button type="button" className="btn-ghost" onClick={onUndo}>
              Undo
            </button>
          )}
        </div>
      )}
      {next && words && (
        <Disclosure label="Why?" size="md" className="mt-2">
          <div className="max-w-prose space-y-2 text-sm text-paper/85">
            <p>{words.why}</p>
            <p>
              We look at your main damage dealer first, then the rest of the
              team. This is a rule of thumb, not a damage calculation.
            </p>
            <p>
              Guides for {nameOf(next.member)}:{' '}
              {next.member.build.guides.map(({ source }, i) => (
                <span key={source.url}>
                  {i > 0 && ' and '}
                  <SourceLink href={source.url} className={LINK}>
                    {source.name}
                  </SourceLink>{' '}
                  (updated {longDate(source.updatedOn)})
                </span>
              ))}
              . Expert opinion.
              {(kind === 'level' || kind === 'buy') && (
                <>
                  {' '}
                  Order:{' '}
                  <SourceLink href={LEVELLING_SOURCE.url} className={LINK}>
                    Icy Veins' levelling guide
                  </SourceLink>
                  .
                </>
              )}
              {(kind === 'skills' || kind === 'bonus') && (
                <>
                  {' '}
                  Skill limits:{' '}
                  <SourceLink href={SKILL_SOURCE.url} className={LINK}>
                    {SKILL_SOURCE.name}
                  </SourceLink>
                  .
                </>
              )}
            </p>
          </div>
        </Disclosure>
      )}
    </section>
  );
}
