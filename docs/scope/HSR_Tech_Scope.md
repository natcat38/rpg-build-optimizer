# HSR Tab: Tech Scope (phases 0 and 1)

Status: **built: every listed team in all four endgame modes, with relic advice for the light cone worn** (2027-01-01). The owner's decisions are in section 3.
Product scope: [Next_Upgrade_Product_Scope.md](Next_Upgrade_Product_Scope.md). Model: the [WuWa tech scope](Next_Upgrade_Tech_Scope.md).

Covers the Honkai: Star Rail tab only. The only damage numbers are the guides' own light cone scores (section 2.7). The live version is 4.8, out since 22 or 23 December 2026 depending on region ([GachaFans](https://gachafans.com/hsr/versions/4.8)).

## 1. Overview

Sizes: S is one or two files, M is a few files with tests, L is mostly data entry and checking. Each slice is one pull request.

**Phase 0: three HSR teams, end to end, with real data**

| Slice | What the owner can do after it          | Main files                                       | Status |
| ----- | --------------------------------------- | ------------------------------------------------ | ------ |
| 1     | Nothing visible: checked data, 3 teams  | `src/hsr/types.ts`, `data.ts`, `data.test.ts`    | Done   |
| 2     | Nothing visible: the ranking, tested    | `src/hsr/compare.ts`, `rank.ts`, `words.ts`      | Done   |
| 3     | Nothing visible: answers that are saved | `src/state/hsrAccount.ts`                        | Done   |
| 4     | Use the whole screen                    | `src/hsr/HsrView.tsx` and parts, `GameShell.tsx` | Done   |

**Phase 1: HSR ready for every current team**

| Slice | What the owner can do after it        | Main files                       | Status |
| ----- | ------------------------------------- | -------------------------------- | ------ |
| 5     | Pick from 21 teams in Memory of Chaos | `src/hsr/builds.ts`, `data.ts`   | Done   |
| 6     | Pick teams for the other three modes  | `data.ts`, `TeamPicker.tsx`      | Done   |
| 7     | Rely on it next patch                 | `docs/runbooks/patch-refresh.md` | Done   |

**Phase 2: get more out of the light cone you have**

| Slice | What the owner can do after it                           | Main files                                    | Status |
| ----- | -------------------------------------------------------- | --------------------------------------------- | ------ |
| 8     | See five boxes: level, light cone, skills, relics, stats | `rank.ts`, `words.ts`, `Checklist.tsx`        | Done   |
| 9     | Know which relic stats to look for, and why              | `targets.ts`, `optimise.ts`, `GearAdvice.tsx` | Done   |

**Next:** the owner uses it with her real account and says whether the advice makes sense.

HSR was built on top of the WuWa branch, which merged first (#181).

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
| Team evidence    | Expert opinion         | Player data by mode, counted 17 December 2026                                                                                                    | [HSR Build](https://hsr-build.com/best-teams), from Prydwen player data                                                                                                                                                                                                                          |
| Season dates     | Set by hand            | Each mode has its own end date, in section 2.2                                                                                                   | GachaFans [4.7](https://gachafans.com/hsr/versions/4.7) and [4.8](https://gachafans.com/hsr/versions/4.8), [Icy Veins](https://www.icy-veins.com/honkai-star-rail/anomaly-arbitration)                                                                                                           |

### 2.2 The most used teams

HSR Build lists the 21 most used teams for each mode. The app has all of them: 25 different teams, 35 characters. Another 63 teams and 54 characters come from guides, without a usage rate. Usage rates cover whole modes, not single fights. Popular does not mean strongest.

| Mode                | Season counted         | Players | List is out of date from       |
| ------------------- | ---------------------- | ------- | ------------------------------ |
| Memory of Chaos     | Echo of Darkness       | 12,390  | 25 January 2027                |
| Pure Fiction        | Fiction Made Truth     | 15,005  | 11 January 2027                |
| Apocalyptic Shadow  | Navigator's Netherveil | 16,355  | 28 December 2026, already over |
| Anomaly Arbitration | version 4.7            | 13,958  | 23 December 2026, already over |

No newer list for the last two was found on 2027-01-01, so the screen says they are out of date. Teams outside the top 21 are not in the app.

### 2.3 Ranking

Same order as WuWa: main damage dealer first, first unmet step wins, a blank answer is asked for and never read as zero.

```text
for each owned character in the team, in slot order:
  take the FIRST that applies:
    1  level below 80                                     -> raise level
    2  a better light cone is owned: a listed one when the worn one is not,
       or one every guide scores higher                   -> equip it
    3  none owned, a free one exists, and it can be had now -> get it
    4a a bonus ability is locked                          -> unlock all three
    4b a top skill is below its stop                      -> raise them together
    5a relic set wrong                                    -> switch set, with body and feet stats
       relic set right, main stats wrong                  -> fix main stats
    5b ornament set wrong, then its main stats            -> same, with sphere and rope
    5c Speed misses the target in 2.4                     -> fix Speed
    6  light cone still not listed, one is buyable        -> get it, battle pass included
    7  nothing above, for the WHOLE team                  -> fill in stats, then what relics should add (2.7)
    8  every stat target met                              -> smaller stats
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
- A set counts as right when both guides list it, or when it is one guide's own first choice. Some guides are older than a set, and nobody wearing a guide's top pick should be told to change it.
- Speed: if both guides give a number, the easier one is the target, because missing it fails both. If one guide says nothing, the other's number is used. If a guide advises something else, such as no extra Speed, there is no target and the box gives the advice in words.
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

### 2.7 Relic advice for the light cone worn

The character page already counts what the light cone gives. So the gap between that page and the guide's stat targets is what relics have to add, and it changes with the light cone.

- **Targets** are Icy Veins' recommended endgame stats. Two characters have a target that holds for some light cones only.
- **Look for** the first target that is short, in the guide's order. Once all are met, CRIT Rate is left alone unless the guide gives a higher top.
- **No damage percentage for relics.** An estimate from crit alone failed for all ten builds [compared with a simulation](../research/hsr-guide-check.md#compared-with-a-simulation), so it was removed.
- **Change to Effect Hit Rate (body) or Break Effect (rope)** when a guide accepts it and the gap is at least half of that main stat. Half is ours.
- **Better light cones** use each guide's own scores. Guides are never mixed, and if they disagree the light cone is left out.
- New relics clear the stats. A new light cone clears them too, except Speed.

## 3. Decisions (owner, 2027-01-01)

**Q1. Which teams? All of them, in every mode, in no order.** Read as every team on the lists in 2.2.

**Q2. Speed is its own step, based on the guides.** It comes after both gear sets, with the rule in 2.4.

**Q3. Should a free light cone come earlier? Follow the guide, so yes.** [Icy Veins' levelling guide](https://www.icy-veins.com/honkai-star-rail/character-leveling) lists what to work on: levels, light cone, traces (skills), relics. It is about levelling a light cone, and no guide we read says when to buy one, so moving the free one up is our reading. "I Can't Get It Yet" puts it off so it never blocks the rest. Battle pass light cones cost real money, so they stay last.

### The guides

Terms read on 2027-01-01:

| Site                                                                                    | What its terms say about automated reading                                                                                                                                                      | Use                                                                                       |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [Prydwen](https://www.prydwen.gg/robots.txt)                                            | [Terms](https://www.prydwen.gg/terms), found 2027-01-02: personal, non-commercial use, no bulk extraction. `robots.txt` allows all readers on guide pages and asks for 10 seconds between pages | Guide 1 for the first 12 characters                                                       |
| [Icy Veins](https://www.icy-veins.com/terms)                                            | Nothing bars it. `robots.txt` allows guide pages                                                                                                                                                | Guide 2                                                                                   |
| [HSR Build](https://www.hsr-build.com/terms)                                            | Quoting with credit is fine, bulk copying is not. `robots.txt` allows Claude by name                                                                                                            | Teams, skill caps, and guide 1 for the other 23. Its builds are Prydwen's guide, reworded |
| [Eneba](https://www.eneba.com/hub/honkai-star-rail/best-trailblazer-harmony-build-hsr/) | `robots.txt` allows its guide pages. Terms not read                                                                                                                                             | Guide 2 for Trailblazer (Harmony) and (Remembrance), because Icy Veins has no guide yet   |
| [GachaFans](https://gachafans.com/legal/terms/global)                                   | Bars overloading the site and bulk extraction. `robots.txt` allows guide pages. Read 2027-01-02                                                                                                 | Mode plans: bosses, weaknesses, reward targets and season dates                           |
| [KQM](https://hsr.keqingmains.com/)                                                     | No terms looked for. Its latest guide news is from version 3.7                                                                                                                                  | Backup for older characters                                                               |
| [All Things How](https://allthings.how/terms-and-conditions/)                           | Bars copying any part without permission                                                                                                                                                        | Link only                                                                                 |
| [Game8](https://game8.co/terms)                                                         | Bars passing on its content. Read 2027-01-02                                                                                                                                                    | Not used for HSR                                                                          |
| Mobalytics, HoYoLAB                                                                     | Barred, see the product scope and WuWa scope                                                                                                                                                    | Link only, never read by an agent                                                         |

- No sign was found that Prydwen and Icy Veins copy each other. They have different authors, and they disagree on some Speed targets, skill orders and sets.
- ⚠️ Prydwen refused further pages after about 15 in one sitting, even at its own pace. We did not go back. The later builds come from HSR Build, which credits Prydwen for them.
- No terms does not mean permission. We type in facts by hand and link back. We do not copy text, scores or artwork.

# What was built

- **Data.** Two guides for each of 89 characters, kept as separate lists in `builds.ts`. Checked against the pages in [hsr-guide-check.md](../research/hsr-guide-check.md).
- **Ranking.** Same function names as WuWa, so a later extraction is easy to judge. Tests cover every step in 2.3, and walk every team from nothing to "in good shape".
- **Relic advice.** `targets.ts` holds the guide numbers, `optimise.ts` the rules in 2.7.
- **Picker.** One mode at a time, most used first. It folds away once a team is picked.
- **One build per character.** Gear answers are shared by every team a character is on. Nobody needed a second build.
- **New gear clears the Speed answer.** Changing relics or ornaments changes Speed, so the app asks again. The other stats are cleared too.
- **Mode plans.** `modes.ts` gives each fight a team from the characters owned. Fights the normal reward needs are filled first, then the damage dealer the guide names, then a matching element, then Starward, then the most used team. Nobody repeats, except in the King fight. Two sites agree on the bosses. Ellen's teams are newer than the player counts, so they have a source of their own and no usage rate. It ignores how well built a team is, and says what is lacking instead.
- **Season end.** From its end date a mode's list says it is out of date. Its teams can still be picked.
- **Still repeated from WuWa:** the form fields, the saved-answer checks and most of the view. Both tabs are now in one place, so extracting them is the next clean-up.

## Implementation notes

- ⚠️ In-game skill levels can read above the cap when she owns extra copies. The form's last option is "10+" or "6+", so those count as done.
- ⚠️ Hyacine's 200 Speed is counted during a fight, and the character page can show less. The screen says it is a rough check.
- Light cones get stronger with duplicates, and some guides rank those separately. Phase 1 ignores this, and also ignores light cone level.
- Two teammates can be told to use the same spare light cone. The app does not know how many copies she owns.
- The level target and skill costs rest on older pages (2023 to 2025). Re-check them next patch.
- Datamined files are not shipped.
