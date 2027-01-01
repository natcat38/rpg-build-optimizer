import { Disclosure } from '../components/ui/Disclosure';
import { SourceLink } from '../components/ui/SourceLink';
import { advise } from './gains';
import type { Member } from './rank';
import { about, echoLines, nameOf } from './words';

/** What each upgrade is worth, per character. Hidden until someone's stats are
 *  filled in. */
export function GainsList({ members }: { members: Member[] }) {
  const rows = members.flatMap((m) => {
    const advice = advise(m, members);
    return advice && advice.kind !== 'ask' ? [{ m, advice }] : [];
  });
  if (!rows.length) return null;
  return (
    <section aria-labelledby="wuwa-gains">
      <h2
        id="wuwa-gains"
        className="mb-3 font-display text-xl font-bold text-paper"
      >
        What Each Upgrade Is Worth
      </h2>
      <ul className="grid gap-4 lg:grid-cols-3">
        {rows.map(({ m, advice }) => (
          <li key={m.characterKey} className="card p-4">
            <h3 className="font-display text-lg font-bold text-paper">
              {nameOf(m)}
            </h3>
            {advice.kind === 'support' ? (
              <p className="mt-2 text-sm text-paper/85">
                {advice.energy < advice.target
                  ? `Look for Energy Regen: ${advice.energy}% now, and the guide asks for ${advice.target}%.`
                  : `Energy Regen is done: ${advice.energy}%, and the guide asks for ${advice.target}%. No need to farm more of it.`}
              </p>
            ) : (
              <>
                <h4 className="mt-2 text-sm font-semibold text-paper">
                  Echoes
                </h4>
                <ul className="list-disc space-y-1 pl-5 text-sm text-paper/85">
                  {echoLines(advice).map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                {advice.weapons.length > 0 && (
                  <>
                    <h4 className="mt-3 text-sm font-semibold text-paper">
                      Weapons better than {m.answers.weapon}
                    </h4>
                    <ul className="list-disc space-y-1 pl-5 text-sm text-paper/85">
                      {advice.weapons
                        .slice(-3)
                        .reverse()
                        .map(({ weapon, percent, checked }) => (
                          <li key={weapon}>
                            {checked
                              ? `${weapon}: ${about(percent)} more damage`
                              : weapon}
                          </li>
                        ))}
                    </ul>
                  </>
                )}
                {advice.buffUnknown && (
                  <p className="mt-2 text-sm text-muted">
                    Fill in your teammates' stats too. One of them gives a crit
                    buff we can't count yet, and it can change this.
                  </p>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
      <Disclosure label="How we worked this out" size="md" className="mt-2">
        <div className="max-w-prose space-y-2 text-sm text-paper/85">
          <p>
            These are estimates of each character's own damage, not the team's.
            We compared them with{' '}
            <SourceLink
              href="https://phrololab.com"
              className="rounded-sm underline underline-offset-2 focus-ring hover:text-paper"
            >
              Phrololab
            </SourceLink>
            , which simulates whole team rotations, and show a percentage only
            where the two agree closely. Without one, trust the order only.
            Nobody has checked them in the game yet.
          </p>
          <p>
            Echo numbers use your crit stats, your echo set, the character's own
            bonuses, and crit buffs from The Shorekeeper and Qiuyuan, all active
            at once. Resonance Chain bonuses are not counted. A substat is
            counted at the middle of its range: 8.4% CRIT Rate or 16.8% CRIT
            DMG. ATK% and skill damage help too, but we have no number for them
            yet.
          </p>
          <p>
            Weapon numbers compare Prydwen's damage scores, worked out in an
            example team. They assume a 5-star weapon at rank 1 and a 4-star at
            rank 5. A 4-star never gets a percentage, because its rank changes
            the answer too much.
          </p>
        </div>
      </Disclosure>
    </section>
  );
}
