import { useEffect, useId, useRef } from 'react';
import { SourceLink } from '../components/ui/SourceLink';
import type { Member, Part } from './rank';
import type { Answers, GearAnswers, SkillKey } from './types';
import { mainStatLines, nameOf, setNames, SKILL_NAME } from './words';

const OFFICIAL = 'https://wutheringwaves.kurogames.com/en/main';
const SKILL_LEVELS = Array.from({ length: 10 }, (_, i) => i + 1);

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
  const levelId = useId();
  useEffect(() => {
    if (jump) root.current?.querySelector<HTMLElement>('[data-blank]')?.focus();
  }, [jump]);

  const { answers: a, agreed, gear, build } = member;
  const name = nameOf(member);
  const weapons = agreed.weapons.map((w): [string, string] => [w, w]);
  const setSkill = (k: SkillKey, v?: string) => {
    const skills = { ...a.skills };
    if (v) skills[k] = Number(v);
    else delete skills[k];
    onAnswers({ ...a, skills });
  };

  return (
    <div ref={root} className="max-w-xl space-y-4 well p-4">
      {part === 'level' && (
        <>
          <div>
            <label
              htmlFor={levelId}
              className="text-sm font-semibold text-paper"
            >
              {name}'s level
            </label>
            <input
              id={levelId}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="1 to 90"
              className="mt-1 field"
              value={a.level ?? ''}
              data-blank={a.level === undefined || undefined}
              onChange={(e) => {
                const text = e.target.value.trim();
                const level = Number(text);
                if (text === '') onAnswers({ ...a, level: undefined });
                else if (/^\d+$/.test(text) && level >= 1 && level <= 90)
                  onAnswers({ ...a, level });
              }}
            />
          </div>
          <button type="button" className="btn-ghost" onClick={onRemove}>
            I Don't Have {name}
          </button>
        </>
      )}

      {part === 'weapon' && (
        <>
          <Choice
            label="Weapon equipped now"
            value={a.weapon}
            options={[...weapons, ['other', 'Something else']]}
            onChange={(weapon) =>
              onAnswers({ ...a, weapon, spareWeapon: undefined })
            }
          />
          {a.weapon === 'other' && (
            <Choice
              label="Do you own one of these, not in use?"
              value={a.spareWeapon}
              options={[['none', 'No, none of them'], ...weapons]}
              onChange={(spareWeapon) => onAnswers({ ...a, spareWeapon })}
            />
          )}
        </>
      )}

      {part === 'skills' && (
        <>
          <p className="text-sm text-muted">
            Only what both guides put in the top three
            {build.label ? ` for the ${build.label}` : ''}.
          </p>
          {agreed.skills.map((k) => (
            <Choice
              key={k}
              label={SKILL_NAME[k]}
              value={a.skills[k]?.toString()}
              options={SKILL_LEVELS.map((n) => [`${n}`, `${n}`])}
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

      {part === 'gear' &&
        (agreed.sets.length === 0 ? (
          <div className="text-sm text-muted">
            <p>Guides disagree, so we give no gear advice here:</p>
            <ul>
              {build.guides.map((g) => (
                <li key={g.source.url}>
                  {g.source.name}: {g.sets.join(' or ')}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <YesNo
              legend={`Wearing the ${setNames(member)} echo set?`}
              value={gear.set}
              onChange={(set) => onGear({ ...gear, set })}
            />
            {gear.set === false ? (
              <div>
                <p className="text-sm text-paper">
                  Then you need new echoes. Look for these main stats:
                </p>
                <Lines lines={mainStatLines(agreed.mainStats)} />
              </div>
            ) : (
              <div>
                <YesNo
                  legend="Do the main stats match?"
                  value={gear.mainStats}
                  onChange={(mainStats) => onGear({ ...gear, mainStats })}
                />
                <p className="text-sm text-muted">
                  The big number at the top of each echo:
                </p>
                <Lines lines={mainStatLines(agreed.mainStats)} />
              </div>
            )}
          </>
        ))}

      <p className="text-xs text-muted">
        Not sure? Check in the game, or on the{' '}
        <SourceLink
          href={OFFICIAL}
          className="rounded-sm underline underline-offset-2 focus-ring hover:text-paper"
        >
          official WuWa site
        </SourceLink>
        .
      </p>
    </div>
  );
}
