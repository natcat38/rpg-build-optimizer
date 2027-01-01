import type { ReactNode } from 'react';
import { Badge } from '../components/ui/Badge';
import { cn } from '../components/ui/cn';
import type { Tone } from '../components/ui/tone';
import { CHARACTERS } from './data';
import type { Member, Part } from './rank';
import { boxOf, nameOf, PART_NAME, type Status } from './words';

const PARTS: Part[] = ['level', 'weapon', 'skills', 'gear', 'stats'];
const LABEL: Record<Status, [Tone, string]> = {
  done: ['jade', '✓ Done'],
  ok: ['muted', 'Works, not the best'],
  change: ['warning', 'Change'],
  ask: ['flux', 'Not filled in'],
  none: ['muted', 'Nothing to do'],
};

/** One row per character: level, weapon, skills, gear, stats. Tapping a box opens its
 *  questions underneath. */
export function Checklist({
  members,
  now,
  open,
  onToggle,
  onOwn,
  onSwap,
  editor,
}: {
  members: Member[];
  /** The box the next step is about. */
  now?: { characterKey: string; part?: Part };
  open?: { characterKey: string; part: Part };
  onToggle: (characterKey: string, part: Part) => void;
  onOwn: (characterKey: string) => void;
  onSwap: (slot: number, characterKey: string) => void;
  editor: ReactNode;
}) {
  return (
    <ul className="space-y-4">
      {members.map((m, slot) => {
        const key = m.characterKey;
        const name = nameOf(m);
        return (
          <li key={key} className="card p-4">
            <h3 className="font-display text-lg font-bold text-paper">
              {name}
            </h3>
            <p className="text-sm text-muted">
              {m.main ? 'Main damage dealer' : 'Teammate'}
              {m.build.label && `, ${m.build.label}`}
              {!m.build.guides[1] &&
                `. One guide: ${m.build.guides[0].source.name}`}
            </p>
            {m.owned ? (
              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {PARTS.map((part) => {
                  const { status, lines } = boxOf(m, part, members);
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
                        'flex touch-target flex-col rounded-lg border p-3 text-left focus-ring transition-colors',
                        isNow
                          ? 'border-accent/60 bg-accent/10'
                          : 'border-white/10 bg-surface-900/50 hover:border-white/25',
                      )}
                    >
                      <span className="sr-only">{name} </span>
                      <span className="flex items-center justify-between gap-2">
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
            {m.others.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted">Also fits here:</span>
                {m.others.map((other) => (
                  <button
                    key={other}
                    type="button"
                    className="btn-ghost"
                    onClick={() => onSwap(slot, other)}
                  >
                    Use {CHARACTERS[other].name}
                  </button>
                ))}
              </div>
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
