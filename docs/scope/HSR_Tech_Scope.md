# HSR Tab: Tech Scope (phases 0 and 1)

Status: **approved and built up to Slice 4 for three teams** (2027-01-01). The owner's decisions are in section 3.
Product scope: [Next_Upgrade_Product_Scope.md](Next_Upgrade_Product_Scope.md). Model: the [WuWa tech scope](Next_Upgrade_Tech_Scope.md).

Covers the Honkai: Star Rail tab only, without damage numbers. The live version is 4.8, out since 22 or 23 December 2026 depending on region ([GachaFans](https://gachafans.com/hsr/versions/4.8)).

## 1. Overview

Sizes: S is one or two files, M is a few files with tests, L is mostly data entry and checking. Each slice is one pull request.

**Phase 0: three HSR teams, end to end, with real data**

| Slice | What the owner can do after it          | Main files                                       | Status |
| ----- | --------------------------------------- | ------------------------------------------------ | ------ |
| 1     | Nothing visible: checked data, 3 teams  | `src/hsr/types.ts`, `data.ts`, `data.test.ts`    | Done   |
| 2     | Nothing visible: the ranking, tested    | `src/hsr/compare.ts`, `rank.ts`, `words.ts`      | Done   |
| 3     | Nothing visible: answers that are saved | `src/state/hsrAccount.ts`                        | Done   |
| 4     | Use the whole screen                    | `src/hsr/HsrView.tsx` and parts, `GameShell.tsx` | Done   |

**Stop here.** The owner fills in her real account and says whether the advice makes sense.

**Phase 1: HSR ready for every current team**

| Slice | What the owner can do after it                 | Main files                                         | Size | Needs |
| ----- | ---------------------------------------------- | -------------------------------------------------- | ---- | ----- |
| 5     | Pick more teams for each Memory of Chaos fight | `src/hsr/data/`                                    | L    | 4     |
| 6     | Pick teams for the other modes                 | `src/hsr/teams.ts`, `HsrView.tsx`, `src/hsr/data/` | M    | 5     |
| 7     | Rely on it next patch                          | `docs/runbooks/patch-refresh.md`, docs             | S    | 6     |

HSR was built on top of WuWa's unmerged branch, because both edit the game tabs. WuWa merges first.

## 2. Core rules

### 2.1 What differs from WuWa

"Ours" means the app's own choice, and the screen must say so.

| Topic            | WuWa                   | HSR                                                                                                                                              | Source, read 2027-01-01                                                                                                                                                                                                                                                                          |
| ---------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Team size        | 3                      | 4                                                                                                                                                | [Prydwen player data](https://www.prydwen.gg/star-rail/memory-of-chaos)                                                                                                                                                                                                                          |
| Level target     | 80 of 90, not sourced  | 80, the highest level. Prydwen's ratings assume it. Using it as the target is ours                                                               | [Icy Veins levelling](https://www.icy-veins.com/honkai-star-rail/character-leveling), [Prydwen](https://www.prydwen.gg/star-rail/characters/castorice)                                                                                                                                           |
| Weapon           | Weapon, by weapon type | Light cone, by Path. On the wrong Path only its stats count, and guides still list a few                                                         | [Icy Veins Castorice](https://www.icy-veins.com/honkai-star-rail/castorice-guide-best-builds)                                                                                                                                                                                                    |
| Free weapon      | Battle pass or craft   | In-game shops sell listed light cones: Forgotten Hall shop and Herta's Store. The battle pass has others                                         | [Shop list](https://www.icy-veins.com/honkai-star-rail/priceless-jewels), [Herta's Store example](https://www.icy-veins.com/honkai-star-rail/cyrene-guide-best-builds)                                                                                                                           |
| Skill caps       | 10 for all             | Basic ATK and memosprite (pet) skills stop at 6. Skill, Ultimate, Talent and Elation Skill stop at 10. Extra copies of a character go past these | HSR Build: [Castorice](https://hsr-build.com/characters/castorice), [Trailblazer Elation](https://hsr-build.com/characters/trailblazer-elation)                                                                                                                                                  |
| Skill stops      | 6, 8, 10               | 6, 8, 10, or 4 then 6 for skills that stop at 6. Ours. 8 is a natural pause: levels 9 and 10 each cost a rare Tracks of Destiny                  | [Cost table, one character](https://thenerdstash.com/honkai-star-rail-jing-yuan-materials-ascension-guide/)                                                                                                                                                                                      |
| Bonus abilities  | None in our form       | Three one-time unlocks per character, at promotions 2, 4 and 6. Doing them before skill levels is ours                                           | [HSR Build](https://hsr-build.com/characters/castorice)                                                                                                                                                                                                                                          |
| Gear             | One echo set           | Two sets: four relics (head, hands, body, feet) and two ornaments (sphere, rope), from different activities                                      | [Prydwen](https://www.prydwen.gg/star-rail/characters/castorice), [Icy Veins levelling](https://www.icy-veins.com/honkai-star-rail/character-leveling)                                                                                                                                           |
| Main stat choice | By cost                | Body, feet, sphere and rope. Head is always HP and hands always ATK                                                                              | [Prydwen relics](https://www.prydwen.gg/star-rail/guides/relics), seen only as a search result because the page refused us                                                                                                                                                                       |
| Speed            | Not used               | Many guides give a Speed number. It can be a minimum (Cyrene 180) or a ceiling (Castorice under 95)                                              | Both guides, linked in the mock-up                                                                                                                                                                                                                                                               |
| Endgame modes    | Tower, Wastes          | Memory of Chaos, Pure Fiction, Apocalyptic Shadow, Anomaly Arbitration. The first three also have a harder third fight called Starward           | [Prydwen](https://www.prydwen.gg/star-rail/memory-of-chaos); Starward: [Chaos](https://www.icy-veins.com/honkai-star-rail/memory-of-chaos-stage-12), [Shadow](https://www.icy-veins.com/honkai-star-rail/apocalyptic-shadow), [Fiction](https://www.icy-veins.com/honkai-star-rail/pure-fiction) |
| Team evidence    | Expert opinion         | Player data: 15,026 players, Memory of Chaos season Echo of Darkness, updated 30 December 2026                                                   | [Prydwen player data](https://www.prydwen.gg/star-rail/memory-of-chaos)                                                                                                                                                                                                                          |
| Season dates     | Set by hand            | This season runs from 14 December 2026 to 25 January 2027, 04:00 server time                                                                     | [All Things How](https://allthings.how/honkai-star-rail-4-8-memory-of-chaos/), next season confirmed by [GachaFans](https://gachafans.com/hsr/versions/4.8)                                                                                                                                      |

### 2.2 The most used teams

Prydwen's default order, which counts teams without extra copies of limited characters (E0). Fight 3 being Starward is our reading: Prydwen only says "Node 3".

| Fight        | Most used team                              | Use rate | Times second place |
| ------------ | ------------------------------------------- | -------- | ------------------ |
| 1            | Himeko Nova, Sparkle, Sunday, Dan Heng (PT) | 0.83%    | 1.4                |
| 2            | Castorice, Evernight, Cyrene, Hyacine       | 2.82%    | 8.5                |
| 3 (Starward) | Silver Wolf LV.999, Aha, Yao Guang, Pearl   | 4.03%    | 4.2                |

The rates look low because players spread across more than 300 teams. The app shows the rank, not the rate. Popular does not mean strongest.

### 2.3 Ranking

Same order as WuWa: main damage dealer first, first unmet step wins, a blank answer is asked for and never read as zero.

```text
for each owned character in the team, in slot order:
  take the FIRST that applies:
    1  level below 80                                     -> raise level
    2  light cone not on either guide's list, listed one owned -> equip it
    3a a bonus ability is locked                          -> unlock all three
    3b a top skill is below its stop                      -> raise them together
    4a relic set wrong                                    -> switch set, with body and feet stats
       relic set right, main stats wrong                  -> fix main stats
    4b ornament set wrong, then its main stats            -> same, with sphere and rope
    4c Speed misses the easier of the two targets         -> fix Speed
    5  light cone not listed, none owned, one is buyable  -> get it, free shop before battle pass
    6  nothing above                                      -> smaller stats
```

| Skills now (pet skill, Ultimate) | Step shown                              |
| -------------------------------- | --------------------------------------- |
| 3, 6                             | Raise the pet skill to 4                |
| 4, 6                             | Raise the pet skill to 6, Ultimate to 8 |
| 6, 8                             | Raise the Ultimate to 10                |
| 6, 10                            | Done, go on to relics                   |

### 2.4 Comparing two guides

WuWa's rules apply unchanged to light cones, top skills and main stats. HSR adds:

- Relic set and ornament set are compared separately. One can disagree while the other still counts.
- Speed has a target only when both guides give a number. If the numbers differ, the easier one is used, because missing it fails both guides. The screen shows both. Otherwise the box gives the advice in words and nothing is checked.
- Guides use different names for one character: "March 7th • Evernight" and "Evernight". Match on our key, never on the name.

### 2.5 Data shapes

See `src/hsr/types.ts`. What differs from WuWa: a light cone has a Path and a place to get it, skills have two caps (`SKILL_CAP` in `rank.ts`), gear is two sets, Speed is a minimum or a ceiling, and a team is four fixed builds with a player count and a season end.

### 2.6 What can be shared with WuWa

[ADR-0029](../adr/0029-each-game-is-its-own-module.md) says games do not import from each other, and repeated code is extracted once HSR is built and the repetition is real. So HSR starts as its own `src/hsr/`, and extraction is a decision after Slice 4.

| Share now                                                     | Repeat now, extract after Slice 4 if it is still the same          | Never share                                      |
| ------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------ |
| `GameShell`, `src/components/ui`, `safeStorage`, `SourceLink` | `Source` type, "do they agree" helpers, the loop over team members | Game data, skill caps and stops, step rules      |
|                                                               | The next-step card and the checklist grid, if props stay simple    | Saved answers: each game has its own storage key |

No ADR conflict. HSR saves relics, ornaments and Speed per build, as WuWa does for gear.

## 3. Decisions (owner, 2027-01-01)

**Q1. Which team first? All three.** Castorice, Silver Wolf LV.999 and Himeko Nova, in no order of priority.

**Q2. Speed is its own step, based on the guides.** It comes after both gear sets, with the rule in 2.4.

**Q3. Should a free light cone come earlier? Not decided, so the approved order stays:** after all gear. In HSR the shop ones cost only in-game currency, so moving them up to step 2 is still our recommendation.

### Recommended guides: Prydwen and Icy Veins

Terms read on 2027-01-01:

| Site                                                          | What its terms say about automated reading                                                                                                 | Use                               |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| [Prydwen](https://www.prydwen.gg/robots.txt)                  | No terms page found, and the privacy page refused us. `robots.txt` allows all readers on guide pages and asks for 10 seconds between pages | Guide 1, and the teams            |
| [Icy Veins](https://www.icy-veins.com/terms)                  | Nothing bars it. `robots.txt` allows guide pages                                                                                           | Guide 2                           |
| [HSR Build](https://www.hsr-build.com/terms)                  | Quoting with credit is fine, bulk copying is not. `robots.txt` allows Claude by name                                                       | Skill caps only                   |
| [KQM](https://hsr.keqingmains.com/)                           | No terms looked for. Its latest guide news is from version 3.7                                                                             | Backup for older characters       |
| [All Things How](https://allthings.how/terms-and-conditions/) | Bars copying any part without permission                                                                                                   | Season dates only, linked         |
| Mobalytics, HoYoLAB                                           | Barred, see the product scope and WuWa scope                                                                                               | Link only, never read by an agent |

- No sign was found that Prydwen and Icy Veins copy each other. They have different authors, and they disagree on some Speed targets, skill orders and sets.
- ⚠️ Prydwen refused further pages after about 15 in one sitting, even at its own pace. So data entry goes one team per sitting. A refusal means stop, not try another way.
- No terms does not mean permission. We type in facts by hand and link back. We do not copy text, scores or artwork.

# Phase 0: what was built

- **Data.** Both guides for 12 characters, each kept as its own list. Checked against the pages in [hsr-guide-check.md](../research/hsr-guide-check.md).
- **Ranking.** Same function names as WuWa, so a later extraction is easy to judge. Tests cover every step in 2.3, and walk all three teams from nothing to "in good shape".
- **New gear clears the Speed answer.** Changing relics or ornaments changes Speed, so the app asks again.
- **Season end.** From 25 January 2027 each team says it is out of date. It can still be picked.
- **Still repeated from WuWa:** the form fields, the saved-answer checks and most of the view. Extract them once both branches are merged, so the two sessions do not edit the same files.

# Phase 1: Every current team

- **Slice 5, more teams (L).** The top few teams for each Memory of Chaos fight, teams she can field first. One team per pull request.
- **Slice 6, other modes and expiry (M).** Pure Fiction, Apocalyptic Shadow and Anomaly Arbitration, from Prydwen's sister pages. Each mode has its own season dates.
- **Slice 7, keep it fresh (S).** An HSR section in the patch runbook.

**Cut line:** if time runs short, stop after the teams the owner actually plays.

## Implementation notes

- ⚠️ In-game skill levels can read above the cap when she owns extra copies. The form's last option is "10+" or "6+", so those count as done.
- ⚠️ Hyacine's 200 Speed is counted during a fight, and the character page can show less. The screen says it is a rough check.
- Light cones get stronger with duplicates, and some guides rank those separately. Phase 1 ignores this, and also ignores light cone level.
- Two teammates can be told to use the same spare light cone. The app does not know how many copies she owns.
- The level target and skill costs rest on older pages (2023 to 2025). Re-check them next patch.
- No damage percentages, including the ones both guides print. Datamined files are not shipped.
