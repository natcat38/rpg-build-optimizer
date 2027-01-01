import type { RefObject } from 'react';
import { Disclosure } from '../components/ui/Disclosure';
import { SourceLink } from '../components/ui/SourceLink';
import type { Member, Step } from './rank';
import { nameOf, sourceAge, type Words } from './words';

const LINK =
  'rounded-sm text-flux-bright underline underline-offset-2 focus-ring';

/** The one thing to do. `next` is missing while the player has nobody on the
 *  team. */
export function NextStepCard({
  next,
  words,
  cardRef,
  onDone,
  onFill,
  onUndo,
}: {
  next: { member: Member; step: Step } | undefined;
  words: Words | undefined;
  cardRef: RefObject<HTMLElement | null>;
  onDone: () => void;
  onFill: () => void;
  onUndo?: () => void;
}) {
  const kind = next?.step.kind;
  const guides = next?.member.build.guides.filter((g) => g !== undefined) ?? [];
  return (
    <section
      ref={cardRef}
      tabIndex={-1}
      aria-labelledby="wuwa-next"
      className="scroll-mt-4 rounded-2xl border border-accent/50 bg-accent/10 p-5 focus-ring sm:p-6"
    >
      <h2 id="wuwa-next" className="text-sm font-semibold text-accent-bright">
        {kind === 'small' ? 'What Helps Most Now' : 'Do This Next'}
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
              onClick={kind === 'ask' ? onFill : onDone}
            >
              {kind === 'ask' ? 'Fill It In' : 'I Did This'}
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
              team. That order is a rule of thumb, not a damage calculation.
            </p>
            <p>
              {guides.length > 1 ? 'Guides' : 'The only guide we have'} for{' '}
              {nameOf(next.member)}:{' '}
              {guides.map(({ source }, i) => (
                <span key={source.url}>
                  {i > 0 && ' and '}
                  <SourceLink href={source.url} className={LINK}>
                    {source.name}
                  </SourceLink>{' '}
                  ({sourceAge(source)})
                </span>
              ))}
              . Expert opinion.
            </p>
          </div>
        </Disclosure>
      )}
    </section>
  );
}
