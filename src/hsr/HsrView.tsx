/**
 * The HSR tab: which character to improve next, and the one thing to do.
 * @packageDocumentation
 */
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useHsrAccount } from '../state/hsrAccount';
import { AnswerEditor } from './AnswerEditor';
import { Checklist } from './Checklist';
import { LIGHT_CONES, TEAMS } from './data';
import { GearAdvice } from './GearAdvice';
import { ModePlan } from './ModePlan';
import { NextStepCard } from './NextStepCard';
import {
  applyStep,
  lineup,
  nextStep,
  type Account,
  type Member,
  type Part,
} from './rank';
import { TeamPicker } from './TeamPicker';
import { describe } from './words';

export default function HsrView() {
  const account = useHsrAccount();
  const [open, setOpen] = useState<{ characterKey: string; part: Part }>();
  const [jump, setJump] = useState(0);
  /** The answers before the last "I did this" or removal. */
  const [before, setBefore] = useState<Account>();
  const card = useRef<HTMLElement>(null);

  const team = TEAMS.find((t) => t.id === account.lastTeam);
  const members = team ? lineup(team, account) : [];
  const next = nextStep(members);
  const nextPart = next?.step.part;
  const editing = members.find((m) => m.characterKey === open?.characterKey);

  const snapshot = () =>
    setBefore({ characters: account.characters, gear: account.gear });
  /** A typed answer makes the old snapshot stale: undoing would lose it. */
  const edit = (change: () => void) => {
    setBefore(undefined);
    change();
  };
  const show = (characterKey: string, part: Part) => {
    setOpen({ characterKey, part });
    setJump((n) => n + 1);
  };

  function pickTeam(id: string) {
    // Rendered now, because the card does not exist before the first pick.
    flushSync(() => {
      account.setTeam(id);
      setOpen(undefined);
    });
    card.current?.focus();
  }

  function done({ member, step }: NonNullable<typeof next>) {
    snapshot();
    const after = applyStep(member, step);
    account.setCharacter(member.characterKey, after.answers);
    account.setGear(member.build.id, after.gear);
    card.current?.focus();
  }

  function remove(m: Member) {
    snapshot();
    account.removeCharacter(m.characterKey);
    setOpen(undefined);
    card.current?.focus();
  }

  return (
    <div className="relative z-10 mx-auto max-w-3xl px-5 py-8 lg:max-w-7xl">
      <main className="flex flex-col gap-8">
        <header>
          <h1 className="font-display text-3xl font-bold text-paper">
            Honkai: Star Rail
          </h1>
          <p className="mt-1 text-muted">
            Pick a team, say what you have, and get one thing to do next.
          </p>
        </header>
        {/* Always mounted, so a changed step is read out. */}
        <p role="status" className="sr-only">
          {next && describe(next.member, next.step).action}
        </p>
        {team && (
          <NextStepCard
            next={next}
            cardRef={card}
            onDone={() => next && done(next)}
            onFill={() =>
              next && nextPart && show(next.member.characterKey, nextPart)
            }
            onLater={
              next?.step.kind === 'buy' &&
              next.member.answers.spareLightCone === 'none' &&
              !LIGHT_CONES[next.step.lightCone].paid
                ? () => {
                    snapshot();
                    account.setCharacter(next.member.characterKey, {
                      ...next.member.answers,
                      spareLightCone: 'later',
                    });
                    card.current?.focus();
                  }
                : undefined
            }
            onUndo={
              before &&
              (() => {
                account.restore(before);
                setBefore(undefined);
                card.current?.focus();
              })
            }
          />
        )}
        <ModePlan account={account} onOpen={pickTeam} />
        <TeamPicker
          account={account}
          key={team?.id}
          selected={team}
          onPick={pickTeam}
        />
        <GearAdvice members={members} />
        {team && (
          <section aria-labelledby="hsr-list">
            <h2
              id="hsr-list"
              className="mb-3 font-display text-xl font-bold text-paper"
            >
              Tap a Box to Change Your Answer
            </h2>
            <Checklist
              members={members}
              now={
                next && {
                  characterKey: next.member.characterKey,
                  part: nextPart,
                }
              }
              open={open}
              onToggle={(characterKey, part) =>
                open?.characterKey === characterKey && open.part === part
                  ? setOpen(undefined)
                  : (setJump(0), setOpen({ characterKey, part }))
              }
              onOwn={(key) => {
                edit(() => account.setCharacter(key, { skills: {} }));
                show(key, 'level');
              }}
              editor={
                open &&
                editing && (
                  <AnswerEditor
                    key={`${open.characterKey}:${open.part}`}
                    member={editing}
                    part={open.part}
                    jump={jump}
                    onAnswers={(a) =>
                      edit(() => account.setCharacter(open.characterKey, a))
                    }
                    onGear={(g) =>
                      edit(() => account.setGear(editing.build.id, g))
                    }
                    onRemove={() => remove(editing)}
                  />
                )
              }
            />
          </section>
        )}
      </main>
      <footer className="mt-10 text-xs text-muted">
        Your answers are saved in this browser only. Not made or endorsed by
        HoYoverse, Prydwen, HSR Build, Icy Veins, GachaFans or Eneba.
      </footer>
    </div>
  );
}
