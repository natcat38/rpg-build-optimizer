# 0027. Damage numbers need evidence from outside the repo before merge

- Status: Accepted
- Date: 2026-12-31

## Context

The damage tests checked the code against our own arithmetic, so a wrong number typed into both
passed. A first check against outside sources found 11 wrong hits in `src/damage/profiles.ts`,
one doubled set bonus, and base CRIT missing for about 100 characters. CI was green throughout.
The maintainer plays casually and should not have to judge whether a damage number looks right.

## Decision

Every number behind the damage estimate is checked by a test whose expected value comes from
outside this repo.

| What                          | Checked against                                | Test                                   |
| ----------------------------- | ---------------------------------------------- | -------------------------------------- |
| Formula                       | Damage recorded by players and other engines   | `src/damage/reference.test.ts`         |
| Talent multipliers            | genshin-db talent labels                       | `src/damage/multiplierSources.test.ts` |
| 4-piece bonuses               | genshin-db set text                            | `src/damage/setBonusSources.test.ts`   |
| Base stats, main stats, 2pc   | genshin-db read directly, and published tables | `src/game/genshin/statSources.test.ts` |
| That these tests catch errors | 21 deliberate errors                           | `npm run damage:check`                 |

- A deliberate error that no test catches fails `npm run damage:check`, which runs in the
  required `verify` job.
- A number with no outside evidence stays listed: `UNCOVERED` in
  `src/damage/__fixtures__/referenceCases.ts`, `unverifiable` in the set bonus fixture, and
  `internal` in the `damage:check` output.
- A published reading the formula does not reproduce stays in the suite as an expected failure.
  Its tolerance is not widened to make it pass.

## Consequences

- A new profile hit or set bonus needs a source entry, or the tests fail.
- Still without outside evidence: RES at 75% or more, reactions that add damage with EM, melt at
  1.5x, EM-scaling hits, and average crit. Four of the 21 deliberate errors are caught only by our
  own arithmetic.
- Zhongli's burst computes 1% to 2.6% below the published readings. The cause is unknown.
- Matching a source does not prove the right line was picked. Review found two more wrong hits
  whose fixture cited the wrong variant of the talent.
- This proves the numbers for one hit. Hit counts per rotation remain a judgement
  ([0016](0016-damage-engine-objective.md)).
- An off-element 2-piece DMG bonus still counts, as [0011](0011-elemental-dmg-as-single-fungible-stat.md)
  chose. A test pins it.

## Alternatives considered

- **Compare with one other calculator only.** Rejected: engines often share one datamine, so they
  can agree and be wrong together.
- **Ask the maintainer to review numbers.** Rejected: nobody can judge 400 numbers by eye.
