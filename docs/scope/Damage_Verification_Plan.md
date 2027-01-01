# How we know the damage numbers match the game

Status: **proposed** (2027-01-01).

A number is trusted when it matches the game itself. Agreement between calculators is not enough, because they often copy the same data.

## Where each game stands

| Game    | In the app?                               | Compared with real damage numbers                                                                                                                                                 | Still missing                                            |
| ------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Genshin | Yes                                       | 14 player readings match and 4 do not (ADR-0027)                                                                                                                                  | A reading from the current version, from the owner       |
| WuWa    | Upgrade estimates only, no damage numbers | The published formula matches 3 readings from versions 1.x to 3.x. Upgrade estimates are [compared with a simulation](../research/wuwa-guide-check.md#compared-with-a-simulation) | Any reading from 4.0                                     |
| HSR     | No damage maths                           | The published formula matches 11 readings from 2023                                                                                                                               | Any crit, any level 80 character, any reading since 2023 |

`npm run readings:check` replays the WuWa and HSR readings. They become the first tests when that code is written.

## What counts as correct

For one hit, in this order:

1. **Stats.** The app's stat page matches the game's within display rounding.
2. **One clean hit.** No teammates, food or triggered effects. The app is within 1 of the game.
3. **Crit.** Crit divided by non-crit equals the CRIT DMG on the stat page.
4. **One effect at a time.** Add a set bonus, then a reaction or debuff, and read again.

If step 1 fails, the inputs are wrong. If step 1 passes and step 2 fails, the formula or the talent number is wrong.

A game passes when two characters pass steps 1 to 3 on the current version. Until then its damage estimates stay hidden. An effect with no reading is labelled as not checked.

This proves single hits. Damage over a whole rotation also depends on how the player plays, so it stays an estimate used to compare upgrades.

## What happens when a game updates

1. `npm run versions:check` runs weekly in GitHub Actions. If a game is ahead of our data, it opens an issue. If it cannot read a version, it fails.
2. A person or agent follows [patch-refresh](../runbooks/patch-refresh.md). Numbers come from the data source. Guides and teams are reviewed by hand.
3. The source tests and `npm run damage:check` must pass before merge.
4. The owner repeats one clean hit per game if the version changed how damage works.
5. Data from an older version is marked out of date in the app until it is refreshed.

The update is not automatic on purpose. New characters and effects are written as text, and a person has to turn that into a rule.

## Order of work

| #   | Step                                                         | Done when                                                       | Who   |
| --- | ------------------------------------------------------------ | --------------------------------------------------------------- | ----- |
| 1   | Read one Genshin hit                                         | `damage:predict` is within 1 of the game, or we know why not    | Owner |
| 2   | Refresh Genshin to 7.3                                       | `versions:check` shows nothing behind                           | Agent |
| 3   | Read one WuWa 4.0 hit, before any WuWa damage code           | The published formula is within 1                               | Owner |
| 4   | Read one HSR hit at level 80, with and without crit          | The published formula is within 1                               | Owner |
| 5   | Write the WuWa damage code, with these readings as its tests | The readings pass, and `damage:check` catches deliberate errors | Agent |
| 6   | The same for HSR                                             | As above                                                        | Agent |

Steps 3 and 4 come before the code because they are the biggest unknown: no public reading covers the current version of either game.
