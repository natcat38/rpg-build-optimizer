import { useEffect, useId, useRef, useState } from 'react';
import { SourceLink } from '../components/ui/SourceLink';
import { LIGHT_CONES } from './data';
import { betterCones, goalsFor } from './optimise';
import {
  LEVEL_TARGET,
  SKILL_CAP,
  type GearPart,
  type Member,
  type Part,
} from './rank';
import { BODY, ROPE } from './types';
import type { Answers, GearAnswers, SkillKey, Stat, Worn } from './types';
import {
  BATTLE_NOTE,
  mainStatLines,
  nameOf,
  noteFor,
  petNote,
  setNames,
  SKILL_NAME,
  speedAdvice,
  speedText,
} from './words';

const STAT_MAX = 99999;
const OFFICIAL = 'https://hsr.hoyoverse.com/en-us/home';

/** Extra copies of a character raise levels past the cap, hence "10+". */
const skillLevels = (k: SkillKey) =>
  Array.from({ length: SKILL_CAP[k] }, (_, i): [string, string] => [
    `${i + 1}`,
    i + 1 === SKILL_CAP[k] ? `${i + 1}+` : `${i + 1}`,
  ]);

function YesNo({
  legend,
  value,
  onChange,
}: {
  legend: string;
  value?: boolean;
  onChange: (v: boolean) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-paper">{legend}</legend>
      <div className="mt-1 flex gap-6">
        {[true, false].map((v) => (
          <label
            key={String(v)}
            className="inline-flex touch-target cursor-pointer items-center gap-2 text-paper"
          >
            <input
              type="radio"
              name={name}
              checked={value === v}
              data-blank={value === undefined || undefined}
              onChange={() => onChange(v)}
              className="h-5 w-5 rounded-full accent-accent focus-ring"
            />
            {v ? 'Yes' : 'No'}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value?: string;
  options: [value: string, text: string][];
  onChange: (v: string | undefined) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-paper">
        {label}
      </label>
      <select
        id={id}
        className="mt-1 field"
        value={value ?? ''}
        data-blank={value === undefined || undefined}
        onChange={(e) => onChange(e.target.value || undefined)}
      >
        <option value="">Choose one</option>
        {options.map(([v, text]) => (
          <option key={v} value={v}>
            {text}
          </option>
        ))}
      </select>
    </div>
  );
}

/** A percentage with up to one decimal. What is typed stays as typed, so "54."
 *  can become "54.2". */
function PercentField({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: number;
  onChange: (v: number | undefined) => void;
}) {
  const id = useId();
  const [text, setText] = useState(value?.toString() ?? '');
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-paper">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        className="mt-1 field"
        value={text}
        data-blank={value === undefined || undefined}
        onChange={(e) => {
          const t = e.target.value.trim().replace(',', '.');
          if (t === '') onChange(undefined);
          else if (!/^\d{1,3}(\.\d?)?$/.test(t)) return;
          else onChange(Number(t));
          setText(t);
        }}
      />
    </div>
  );
}

/** A whole number from 1 to `max`. Anything else is not accepted. */
function NumberField({
  label,
  max,
  value,
  onChange,
}: {
  label: string;
  max: number;
  value?: number;
  onChange: (v: number | undefined) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-paper">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder={`1 to ${max}`}
        className="mt-1 field"
        value={value ?? ''}
        data-blank={value === undefined || undefined}
        onChange={(e) => {
          const text = e.target.value.trim();
          const n = Number(text);
          if (text === '') onChange(undefined);
          else if (/^\d+$/.test(text) && n >= 1 && n <= max) onChange(n);
        }}
      />
    </div>
  );
}

const Lines = ({ lines }: { lines: string[] }) => (
  <ul className="text-sm text-muted">
    {lines.map((l) => (
      <li key={l}>{l}</li>
    ))}
  </ul>
);

/** The open box of the checklist. `jump` changes when "Fill It In" is pressed,
 *  which moves focus to the first blank. */
export function AnswerEditor({
  member,
  part,
  jump,
  onAnswers,
  onGear,
  onRemove,
}: {
  member: Member;
  part: Part;
  jump: number;
  onAnswers: (a: Answers) => void;
  onGear: (g: GearAnswers) => void;
  onRemove: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (jump) root.current?.querySelector<HTMLElement>('[data-blank]')?.focus();
  }, [jump]);

  const { answers: a, agreed, gear, build } = member;
  const name = nameOf(member);
  const cones = agreed.lightCones.map((c): [string, string] => [c, c]);
  const setSkill = (k: SkillKey, v?: string) => {
    const skills = { ...a.skills };
    if (v) skills[k] = Number(v);
    else delete skills[k];
    onAnswers({ ...a, skills });
  };

  const goals = goalsFor(member);
  const has = (...stats: string[]) =>
    stats.every((s) => goals.some((g) => g.stat === s));
  const better = betterCones(member);

  function gearQuestions(part: GearPart) {
    const worn: Worn = gear[part] ?? {};
    const save = (w: Worn) => onGear({ ...gear, [part]: { ...worn, ...w } });
    const lines = [...mainStatLines(member, part), ...noteFor(member, part)];
    return (
      <>
        <YesNo
          legend={`Wearing ${part === 'relics' ? 'four pieces' : 'both pieces'} of ${setNames(member, part)}?`}
          value={worn.set}
          onChange={(set) => save({ set })}
        />
        {worn.set === false ? (
          <div>
            <p className="text-sm text-paper">
              Then you need new pieces. Look for these main stats:
            </p>
            <Lines lines={lines} />
          </div>
        ) : (
          <div>
            <YesNo
              legend={`Do the ${part === 'relics' ? 'relic' : 'ornament'} main stats match?`}
              value={worn.mainStats}
              onChange={(mainStats) => save({ mainStats })}
            />
            <p className="text-sm text-muted">
              The big number at the top of each piece:
            </p>
            <Lines lines={lines} />
          </div>
        )}
      </>
    );
  }

  return (
    <div ref={root} className="max-w-xl space-y-4 well p-4">
      {part === 'level' && (
        <>
          <NumberField
            label={`${name}'s level`}
            max={LEVEL_TARGET}
            value={a.level}
            onChange={(level) => onAnswers({ ...a, level })}
          />
          <button type="button" className="btn-ghost" onClick={onRemove}>
            I Don't Have {name}
          </button>
        </>
      )}

      {part === 'lightCone' && (
        <>
          <Choice
            label="Light cone equipped now"
            value={a.lightCone}
            options={[...cones, ['other', 'Something else']]}
            onChange={(lightCone) => {
              onAnswers({ ...a, lightCone, spareLightCone: undefined });
              // A light cone is part of every number except Speed.
              onGear({ ...gear, stats: undefined });
            }}
          />
          {a.lightCone === 'other' && (
            <Choice
              label="Do you own one of these, not in use?"
              value={a.spareLightCone}
              options={[
                ['none', 'No, none of them'],
                ...(member.forSale && !LIGHT_CONES[member.forSale].paid
                  ? [
                      ['later', "No, and I can't get one yet"] as [
                        string,
                        string,
                      ],
                    ]
                  : []),
                ...cones,
              ]}
              onChange={(spareLightCone) => onAnswers({ ...a, spareLightCone })}
            />
          )}
          {a.lightCone !== 'other' && better.length > 0 && (
            <Choice
              label="Do you own a better one, not in use?"
              value={a.spareLightCone}
              options={[
                ['none', 'No, none of them'],
                ...better.map(({ lightCone: c }): [string, string] => [c, c]),
              ]}
              onChange={(spareLightCone) => onAnswers({ ...a, spareLightCone })}
            />
          )}
        </>
      )}

      {part === 'skills' && (
        <>
          <YesNo
            legend="All three bonus abilities unlocked?"
            value={a.bonus}
            onChange={(bonus) => onAnswers({ ...a, bonus })}
          />
          <p className="text-sm text-muted">
            They are the three big extra nodes on the Traces page.
          </p>
          <Lines
            lines={[
              'Skill levels, only for what both guides put at the top.',
              ...petNote(agreed.skills),
            ]}
          />
          {agreed.skills.map((k) => (
            <Choice
              key={k}
              label={SKILL_NAME[k]}
              value={a.skills[k]?.toString()}
              options={skillLevels(k)}
              onChange={(v) => setSkill(k, v)}
            />
          ))}
          {agreed.skillsDiffer && (
            <div className="text-sm text-muted">
              <p>Guides disagree on the rest:</p>
              <ul>
                {build.guides.map((g) => (
                  <li key={g.source.url}>
                    {g.source.name}:{' '}
                    {g.topSkills.map((k) => SKILL_NAME[k]).join(', ')}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      {part === 'relics' && (
        <>
          {gearQuestions('relics')}
          {gearQuestions('ornaments')}
        </>
      )}

      {part === 'stats' &&
        (agreed.speed ? (
          <>
            <NumberField
              label={`${name}'s Speed on the character page`}
              max={999}
              value={gear.speed}
              onChange={(speed) => onGear({ ...gear, speed })}
            />
            <Lines
              lines={[
                ...build.guides.map(
                  (g) => `${g.source.name}: ${speedText(g.speed)}`,
                ),
                ...(agreed.speed.inBattle ? [BATTLE_NOTE] : []),
              ]}
            />
          </>
        ) : (
          <p className="text-sm text-muted">
            There is no Speed number to check here. {speedAdvice(member)}
          </p>
        ))}

      {part === 'stats' && (
        <>
          <p className="text-sm text-muted">
            Copy these from {name}'s page in the game, outside a fight. They
            change with the light cone and with every relic.
          </p>
          {goals.map(({ stat }) => {
            const save = (v?: number) =>
              onGear({ ...gear, stats: { ...gear.stats, [stat]: v } });
            return stat === 'ATK' || stat === 'HP' || stat === 'DEF' ? (
              <NumberField
                key={stat}
                label={stat}
                max={STAT_MAX}
                value={gear.stats?.[stat]}
                onChange={save}
              />
            ) : (
              <PercentField
                key={stat}
                label={`${stat} %`}
                value={gear.stats?.[stat]}
                onChange={save}
              />
            );
          })}
          {(has('CRIT Rate', 'CRIT DMG') || has('Effect Hit Rate')) && (
            <Choice
              label="Main stat on the body piece"
              value={gear.body}
              options={BODY.map((s) => [s, s])}
              onChange={(v) => onGear({ ...gear, body: v as Stat })}
            />
          )}
          {has('Break Effect') && (
            <Choice
              label="Main stat on the rope"
              value={gear.rope}
              options={ROPE.map((s) => [s, s])}
              onChange={(v) => onGear({ ...gear, rope: v as Stat })}
            />
          )}
        </>
      )}

      <p className="text-xs text-muted">
        Not sure? Check in the game, or on the{' '}
        <SourceLink
          href={OFFICIAL}
          className="rounded-sm underline underline-offset-2 focus-ring hover:text-paper"
        >
          official HSR site
        </SourceLink>
        .
      </p>
    </div>
  );
}
