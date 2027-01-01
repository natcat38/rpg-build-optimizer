# Runbook: per-patch data refresh

Run this every game patch. The optimiser itself is patch-agnostic; the hand-curated
tables underneath it are not.

> **Team recommendations are per-patch by design.** Abyss blessings, Imaginarium
> Theater element restrictions and Stygian Onslaught bosses change every patch, so
> _this runbook — not code — is what keeps them honest_, until per-mode modifiers are
> modelled as data (deferred; the shipped decision is
> [ADR-0018](../adr/0018-mode-aware-team-recommendation.md)).

`npm run versions:check` compares the live version of each game with our data. It runs weekly and
opens an issue when we are behind.

## Checklist

1. **Bump the patch string first.** Set `patch:` in `scripts/build-dataset.ts`. It
   reaches the app as `PATCH` (header chip, footer, Teams curation note), so a stale value
   is visible to users.

2. **Refresh the dataset.**

   ```bash
   npm run build:data
   ```

   Bump the `genshin-db` dependency first if the new patch's characters or weapons are
   missing from it.

3. **Re-verify each curated table** against its `source` URL and the patch notes:
   - `src/meta/metaTargets.ts` — build recipes (set, main stats, ER floor, objective,
     stat targets, signature weapon).
     Also re-read each guide's weapon ranking: a new banner weapon moves `weapon`, and
     a new craftable or battle-pass weapon moves `weaponAccessible`.
     Re-check any character whose kit was reworked.
   - `src/teams/comps.ts` — comp archetypes. New Abyss blessings can change which
     archetypes are top-tier, so **re-rank the `tier` values**, not just the rosters.
   - `src/damage/profiles.ts` — rotations and talent multipliers.
   - `src/damage/setBonuses.ts` — curated 4pc bonuses ([ADR-0020](../adr/0020-four-piece-set-bonuses-at-full-uptime.md)).
     Re-verify each entry against its `source` wiki page, and re-check
     `UNMODELLED_FOUR_PIECE`: a new patch's sets need an entry one side or the
     other, and a reworked set can move between them.
   - The source tests ([ADR-0027](../adr/0027-damage-numbers-need-outside-evidence.md)) fail when a
     number disagrees with `genshin-db`. Fix the number, not the test.

4. **Add entries for new characters.** Every character who is a weight-1.0 "ideal" pick
   in any archetype needs a `META_TARGETS` recipe — the coverage test in
   `src/teams/comps.test.ts` fails otherwise, because an uncovered ideal gets an
   unconstrained solve that returns a rainbow stat-stick.

5. **Verify and re-benchmark.**

   ```bash
   npm test
   npm run damage:check
   npm run bench
   ```

   Commit the regenerated `docs/speed-report.md` if it changed.

## Wuthering Waves mode plans

Each mode in `src/wuwa/modes.ts` has an `endsOn` date. After it, the tab hides that plan. When a new season starts:

1. Open the Game8 pages in that mode's `sources`. Check they name the new season.
2. Update `endsOn`, the bosses, what each resists, `best`, `picks`, `twice`, the reward numbers in `tips`, and the version and date in the comment on `sources`.
3. Only use team ids from `TEAMS`. Leave out a team Game8 does not list.
4. Run `npx vitest run src/wuwa`. Some tests name this season's teams, so expect to update them.

The team list and builds have no checklist yet (Slice 8 of the [WuWa tech scope](../scope/Next_Upgrade_Tech_Scope.md)).

## Honkai: Star Rail

The HSR tab runs on its own dates. Run this when a list says it is out of date, and after each HSR
version.

1. **Team lists.** Read the four mode pages under `hsr-build.com/best-teams`. In `src/hsr/data.ts`,
   update `MODES` (season, players, end date, count date) and each team's `usage`, add teams that
   are new to a list of 21, and drop teams that are on none. `data.test.ts` checks the 21.
2. **New characters.** Add two guides from two websites to `src/hsr/builds.ts`, and the character,
   light cones and sets to `data.ts`. No second guide means the team stays out.
3. **Changed guides.** For each build, compare the guide's own date with `updatedOn`. Retype the
   ones that moved.
4. **Targets and light cone scores.** Update `src/hsr/targets.ts` from the same pages. A new character
   needs an entry, and `optimise.test.ts` fails without one.
5. **Check the typing** against the saved pages, and record any choice you had to make in
   [hsr-guide-check.md](../research/hsr-guide-check.md).

6. **Mode plans.** When a season in `src/hsr/modes.ts` ends, read that mode's GachaFans guide and check
   the bosses and elements against HSR Build. Update `endsOn`, the source dates, `tips`, and each
   fight's `boss`, `weak`, `best` and `note`. `best` takes only main damage dealers with a team in
   `TEAMS`. Anomaly Arbitration changes with every version, the others about every six weeks.

Wait 2 seconds between pages on HSR Build. If a site refuses, stop.
