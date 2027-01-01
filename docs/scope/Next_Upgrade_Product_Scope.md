# Next Upgrade: Product Scope

Status: **approved by the owner** (2026-12-31). The tech scope follows in the Plan stage.

## 1. Background and problem

The owner plays Wuthering Waves (WuWa), Honkai: Star Rail (HSR) and Genshin Impact casually, with limited stamina and money. Guides describe the ideal build. They do not say which upgrade matters most for the account she has.

The app today covers Genshin only. It has one recommended build per character, counts all three talents equally, and does not compare a weapon upgrade with more relic farming.

## 2. Proposed solution

One app with a tab per game. Each tab answers: **which character do I improve next, and what one thing do I do?**

- **Teams come first.** Each season she opens the app, sees the teams other players use for the current endgame, and picks one. The app says how to improve that team with what she owns.
- **A build belongs to a character in a mode, not to a character.** A character can have several builds, each with its own weapon list, gear set and skill order. The team decides which one applies.
- **Supports are judged by what they give the team**, not by their own damage.
- **Only three things are advised on:** weapon, skills/talents, and relics/artifacts/echoes. Character level is shown because an unlevelled character changes the answer.
- **Only owned characters** are ranked.

## 3. Phases

| Phase | Goal                                                                | Game order           |
| ----- | ------------------------------------------------------------------- | -------------------- |
| 0     | One WuWa team, end to end, with real data                           | WuWa                 |
| 1     | Priority list from guides and current levels, no damage percentages | WuWa → HSR → Genshin |
| 2     | Estimated team damage gain per upgrade, for main teams only         | WuWa → HSR → Genshin |

Each game ships on its own. WuWa phase 1 is usable before HSR starts. Effort is estimated in the tech scope.

### Where the teams come from

Checked in a browser on 2026-12-31:

| Game    | Source                                                                                   | Kind of evidence                                                                                          | Limits                                                                                                                                                  |
| ------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HSR     | [Prydwen Memory of Chaos](https://www.prydwen.gg/star-rail/memory-of-chaos)              | Player data: 12,390 players, current season, updated 17 December 2026. Sister pages cover the other modes | Processed data is [MIT licensed](https://huggingface.co/datasets/LvlUrArti/MocDataProcessed), credit requested. Full team lists in it are not confirmed |
| Genshin | [AstraVoy team rankings](https://astravoy.net/genshin/team-rankings), from YShelper data | Player data: 57,579 team appearances over 3 seasons. Covers Spiral Abyss and Stygian Onslaught            | Leaves out Traveler. Popular does not mean strongest. Reuse terms not found                                                                             |
| WuWa    | [Prydwen team tier list](https://www.prydwen.gg/wuthering-waves/team-tier-list)          | Expert opinion for version 4.0, updated 22 December 2026. Covers Tower of Adversity and Whimpering Wastes | No player usage data found, so the app labels it as opinion. [Terms](https://www.prydwen.gg/terms): personal, non-commercial use, no bulk extraction    |

Teams are entered per season with a link back to the source. Pages are not scraped.

### Where the builds and account data come from

The official WuWa guide site and HoYoLAB show recommended builds beside the owner's account. **The app will not copy data out of them automatically.** [HoYoLAB's terms](https://www.hoyolab.com/agreement) (6c) bar copying and scraping without written permission. [Kuro's terms](https://wutheringwaves.kurogames.com/p/language_en/terms_of_service.html) (3(4)) bar downloading or copying their content without consent. Both allow account suspension.

Instead, she fills in a short form for the characters on the chosen team, with a link to the official page beside it: level, weapon, skill levels, and whether the gear set and main stats match. Answers stay in her browser, so each character is entered once and then only updated. Genshin keeps its existing import.

### How wrong data is kept out

The owner cannot be expected to spot a bad recommendation, so the app has to.

1. **Every fact has a source, a date and a version.** No source, not shown. The one exception is pacing the app chooses itself, such as skill stops, which is labelled as our own rule of thumb.
2. **Two sources where we can get them.** A character with one guide is marked `One guide`. With two, the independent guides are compared, with a link to the official page. If they disagree, the app shows `Guides disagree` with both, and does not pick silently.
3. **Evidence is labelled:** `Used by players` with the sample size, or `Expert opinion`.
4. **Automatic checks block bad data.** Characters, weapons and sets must exist. The weapon must fit the character. Set pieces must add up. Skill targets cannot exceed the cap. Teams must have the right number of different characters.
5. **Old data expires.** When a season or version ends, its teams are marked out of date and stop being recommended.
6. **No invented numbers.** Text or figures written by AI are never a source. Phase 2 damage estimates are compared with a published calculator or simulation, and hidden where they do not agree closely enough. [The verification plan](Damage_Verification_Plan.md) sets the tolerance.
7. **Every recommendation has a "Why?"** in plain words, with its source link.

## 4. What the user sees

Written for a casual player: plain words, no unexplained jargon, one clear next step.

1. Tabs along the top for WuWa, HSR and Genshin. WuWa opens first, then the last tab used.
2. **Current endgame teams** as character cards. Teams she can field come first.
3. She picks a team and fills in any character the app has not seen.
4. **Do this next:** one large card with a single action.
5. Below it, one card per character, always in the same order: weapon, skills, gear. Each shows `Done` or what to change, like the official guide pages.

The layout follows that structure but uses its own design and no copied artwork. Genshin moves to the same layout, so all three tabs work the same way.

```text
Do this next
Raise [character]'s top three skills to 8.
Why? Both guides rank them highest, and they are below target.
```

### Phase 1 ranking rule

Take the first unmet step for each character, then rank the team's main damage dealer first:

1. Character level is too low to use the build.
2. The weapon is off the guide's list and a listed one is already owned.
3. The guide's top-ranked skills are below target.
4. The gear set or main stats are wrong.
5. A listed weapon can be bought or crafted, including the battle pass.
6. Substats are weak.

This is a rule of thumb, not a damage calculation, and the page says so. **Phase 1 cannot say how much stronger a battle pass weapon is than more farming.** Phase 2 answers that.

### Advice from real stats (added 2027-01-01)

The owner tried the tab on a well-built team. Every box said `Done`, so it had nothing left to say. Once a character passes every check, the tab now uses their real crit stats to say:

- which substat to look for next, and about how much damage one more gives
- whether the 4-cost main stat should change, given the weapon and set worn now
- when a stat is wasted or there is spare Energy Regen to trade
- how much better each listed weapon is than the one equipped
- for a support, whether the team buff is already at its maximum

These are estimates of one character's own damage and say so. They do not promise an endgame clear: rotation and enemies matter too.

### What the endgame team lacks (added 2027-01-02)

The owner's goal is to build the best characters for the endgame team they are used in, and to see what is missing. So in every tab:

- a listed weapon that is not the best one says `Works, not the best`, never `Done`. Owning a better one that is not in use becomes the next step
- the gap is shown per character: in Genshin's plan as "What's Missing", in WuWa's mode plan under each fight, in HSR as relic stats for the light cone worn

HSR has no plan per fight yet. It needs boss data from a source first.

### Which mode are you stuck in? (added 2027-01-01)

The owner's builds are mostly finished, yet rewards in two modes stay out of reach. Good builds are not enough: each mode also needs the right teams, in the right order. She picks Whimpering Wastes or Endstate Matrix and sees:

- what the rewards need, so she knows what she can skip
- one team for each half or boss, from the characters she owns, and what to equip on it
- who on that team still needs building, with a button that opens the team
- in Endstate Matrix, when two teams need the same weapon

No character is used more often than the mode allows. It is a plan to try, not a promised clear. When the season ends the plan is hidden, because old bosses give wrong advice. Tower of Adversity has no plan yet.

### Missing data

| Case                                 | Shown                                                   |
| ------------------------------------ | ------------------------------------------------------- |
| Owned character with no guide build  | `No build data for this character yet.` Never guessed   |
| A field is blank                     | Ask for that field. Never treat it as zero              |
| Character in two teams, two modes    | One row per mode, noting when the gear cannot be shared |
| Guide older than the current version | Show the version the guide was written for              |

## 5. Success check

- Within one minute of opening a tab, she knows the next upgrade for the team she picked.
- Every recommendation shown passes the seven data rules above.

## 6. Out of scope

- Characters she does not own, pull advice and banner schedules
- Full rotation simulation
- Accounts, or storing anything on a server
- A gear optimiser for WuWa or HSR

## 7. Decisions

Settled by the owner on 2026-12-31:

- All three games, in the order WuWa, HSR, Genshin, switched by tabs
- Guide priorities first, damage estimates second for main teams
- The phase 1 ranking order
- Ranking is mostly by team, with separate builds for flexible characters
- Teams follow what other players use in the current endgame, not a fixed list
- Account data should not depend on Inventory Kamera
- The interface can be reworked

Settled after the owner tried the WuWa mock-up (2026-12-31):

- The screen is a checklist: one row per character, and tapping a box changes that answer
- A character's top three skills are raised together in stops, not one at a time. The stops are 6, 8 and 10. 10 is the game's cap, 6 and 8 are our own pacing and say so
- A wrong gear set and its main stats are one step. Main stats are a step of their own only when the set is already right
- Everyone goes to level 80. Only the main damage dealer goes on to 90, last of all
- Prydwen and Mobalytics are the two guides, on trial for the first team: Hsin, Suoming and The Shorekeeper
- Characters added after that use Prydwen alone, marked `One guide` (2027-01-01)
- The ranking order stays as written, including paid steps for the main damage dealer before teammates

Settled after the owner tried the built tab (2027-01-01):

- Damage estimates for the first team come before more teams. This brings part of phase 2 forward
- An agent may read the owner's own character data from the official site in her browser when she asks. It picks out her stats and does not save the page. The app itself still does not read the site
- Build advice must fit the weapon and stats she has, not only the ideal build

Defaults chosen for her, open to change:

- A short form instead of automatic export, because of the terms above
- Expert opinion for WuWa teams until a player-data source exists

Supporting more than one game reverses [ADR-0012](../adr/0012-collapse-gameadapter-seam-to-concrete-adapter.md) and a README non-goal. Both are updated in the Plan stage.
