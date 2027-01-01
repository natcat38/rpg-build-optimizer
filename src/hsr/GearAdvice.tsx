import { Disclosure } from '../components/ui/Disclosure';
import { advise } from './optimise';
import type { Member } from './rank';
import { betterText, nameOf, relicLines } from './words';

/** For the light cone each character has now: what the relics should add, and
 *  which light cones would do better. Hidden until someone's numbers are in. */
export function GearAdvice({ members }: { members: Member[] }) {
  const rows = members.flatMap((m) => {
    const advice = advise(m);
    return m.owned && m.answers.lightCone && !advice.missing.length
      ? [{ m, advice }]
      : [];
  });
  if (!rows.length) return null;
  return (
    <section aria-labelledby="hsr-gear">
      <h2
        id="hsr-gear"
        className="mb-3 font-display text-xl font-bold text-paper"
      >
        Relics for the Light Cone You Have
      </h2>
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {rows.map(({ m, advice }) => (
          <li key={m.characterKey} className="card p-4">
            <h3 className="font-display text-lg font-bold text-paper">
              {nameOf(m)}
            </h3>
            <p className="text-sm text-muted">
              {m.answers.lightCone === 'other'
                ? 'With a light cone no guide lists'
                : `With ${m.answers.lightCone}`}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-paper/85">
              {relicLines(advice).map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            {advice.better.length > 0 && (
              <>
                <h4 className="mt-3 text-sm font-semibold text-paper">
                  Better Light Cones
                </h4>
                <ul className="list-disc space-y-1 pl-5 text-sm text-paper/85">
                  {advice.better.slice(0, 3).map((c) => (
                    <li key={c.lightCone}>
                      {c.lightCone}: {betterText(c)}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </li>
        ))}
      </ul>
      <Disclosure label="How we worked this out" size="md" className="mt-2">
        <div className="max-w-prose space-y-2 text-sm text-paper/85">
          <p>
            The targets are Icy Veins' recommended endgame stats. The character
            page already counts what the light cone gives, so anything still
            missing has to come from relics.
          </p>
          <p>
            Damage from relics is an estimate. It only looks at CRIT Rate and
            CRIT DMG on the character page, for that character alone. Bonuses
            gained during a fight are not counted, and some characters gain a
            lot of CRIT Rate there. A small stat is counted at its average size:
            2.9% CRIT Rate or 5.8% CRIT DMG.
          </p>
          <p>
            Light cone numbers come from HSR Build and Icy Veins, each worked
            out in the guide's own test team. They assume one copy of a 5-star
            from a warp, and five copies of the others. When the two guides
            disagree about which is better, we leave that light cone out.
          </p>
        </div>
      </Disclosure>
    </section>
  );
}
