import type { ReactNode } from 'react';
import { Badge } from '../components/ui/Badge';
import { cn } from '../components/ui/cn';
import type { Tone } from '../components/ui/tone';
import type { Member, Part } from './rank';
import { boxOf, nameOf, PART_NAME, type Status } from './words';

const PARTS: Part[] = ['level', 'lightCone', 'skills', 'relics', 'stats'];
const LABEL: Record<Status, [Tone, string]> = {
  done: ['jade', '✓ Done'],
  ok: ['muted', 'Works, not the best'],
  change: ['warning', 'Change'],
  ask: ['flux', 'Not filled in'],
  none: ['muted', 'Nothing to do'],
};

/** One row per character: one box for each thing to check. Tapping a box opens its
 *  questions underneath. */
export function Checklist({
  members,
  now,
  open,
  onToggle,
  onOwn,
  editor,
}: {
  members: Member[];
  /** The box the next step is about. */
  now?: { characterKey: string; part?: Part };
  open?: { characterKey: string; part: Part };
  onToggle: (characterKey: string, part: Part) => void;
  onOwn: (characterKey: string) => void;
  editor: ReactNode;
}) {
  return (
    <ul className="space-y-4">
      {members.map((m) => {
        const key = m.characterKey;
        const name = nameOf(m);
        return (
          <li key={key} className="card p-4">
            <h3 className="font-display text-lg font-bold text-paper">
              {name}
            </h3>
            <p className="text-sm text-muted">
              {m.main ? 'Main damage dealer' : 'Teammate'}
            </p>
            {m.owned ? (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {PARTS.map((part) => {
                  const { status, lines } = boxOf(m, part);
                  const isNow = now?.characterKey === key && now.part === part;
                  const [tone, label] = isNow
                    ? (['accent', 'Do this next'] as const)
                    : LABEL[status];
                  return (
                    <button
                      key={part}
                      type="button"
                      aria-expanded={
                        open?.characterKey === key && open.part === part
                      }
                      onClick={() => onToggle(key, part)}
                      className={cn(
                        'flex touch-target min-w-0 flex-col rounded-lg border p-3 text-left focus-ring transition-colors',
                        isNow
                          ? 'border-accent/60 bg-accent/10'
                          : 'border-white/10 bg-surface-900/50 hover:border-white/25',
                      )}
                    >
                      <span className="sr-only">{name} </span>
                      <span className="mb-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                        <span className="font-semibold text-paper">
                          {PART_NAME[part]}
                        </span>
                        <Badge tone={tone}>{label}</Badge>
                      </span>
                      {lines.map((l) => (
                        <span key={l} className="block text-sm text-muted">
                          {l}
                        </span>
                      ))}
                    </button>
                  );
                })}
              </div>
            ) : (
              <button
                type="button"
                className="mt-3 btn-ghost"
                onClick={() => onOwn(key)}
              >
                I Have {name}
              </button>
            )}
            {open?.characterKey === key && m.owned && (
              <div className="mt-3">{editor}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
