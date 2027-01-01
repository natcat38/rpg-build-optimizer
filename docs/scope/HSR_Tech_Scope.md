# HSR Tab: Tech Scope (phases 0 and 1)

Status: **draft** (2027-01-01). Waiting for the owner to try the mock-up and answer section 3. No app code exists yet.
Product scope: [Next_Upgrade_Product_Scope.md](Next_Upgrade_Product_Scope.md), already approved. Model: the [WuWa tech scope](Next_Upgrade_Tech_Scope.md). Design reference: `prototypes/hsr/index.html`, thrown away after Slice 4.

Covers the Honkai: Star Rail tab only, without damage numbers. The live version is 4.8, out since 22 or 23 December 2026 depending on region ([GachaFans](https://gachafans.com/hsr/versions/4.8)).

## 1. Overview

Sizes: S is one or two files, M is a few files with tests, L is mostly data entry and checking. Each slice is one pull request.

**Phase 0: one HSR team, end to end, with real data**

| Slice | What the owner can do after it           | Main files                                       | Size | Needs             |
| ----- | ---------------------------------------- | ------------------------------------------------ | ---- | ----------------- |
| 1     | Nothing visible: checked data for a team | `src/hsr/types.ts`, `src/hsr/data/`, data tests  | M    | Q1                |
| 2     | Nothing visible: the ranking, tested     | `src/hsr/compare.ts`, `rank.ts`, `words.ts`      | M    | 1, Q2, Q3         |
| 3     | Nothing visible: answers that are saved  | `src/state/hsrAccount.ts`                        | S    | 1                 |
| 4     | Use the whole screen for that team       | `src/hsr/HsrView.tsx` and parts, `GameShell.tsx` | M    | 2, 3, WuWa merged |

**Stop here.** The owner fills in her real account and says whether the advice makes sense.

**Phase 1: HSR ready for every current team**

| Slice | What the owner can do after it                            | Main files                                         | Size | Needs |
| ----- | --------------------------------------------------------- | -------------------------------------------------- | ---- | ----- |
| 5     | Pick the top teams for each Memory of Chaos fight         | `src/hsr/data/`                                    | L    | 4     |
| 6     | Pick teams for the other modes, and see out-of-date teams | `src/hsr/teams.ts`, `HsrView.tsx`, `src/hsr/data/` | M    | 5     |
| 7     | Rely on it next patch                                     | `docs/runbooks/patch-refresh.md`, docs             | S    | 6     |

Slices 1 to 3 touch no shared file, so they can go ahead while WuWa is still moving. Slice 4 edits the shell, so it waits until WuWa's branch is merged.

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
    4c Speed misses the target both guides share          -> fix Speed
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
- Speed has a target only when both guides accept the same number. Otherwise the box shows `No target` and both answers. Targets that depend on another character ("one less than the main damage dealer") have no number.
- Guides use different names for one character: "March 7th • Evernight" and "Evernight". Match on our key, never on the name.

### 2.5 Data shapes

```ts
type Path =
  | 'hunt'
  | 'destruction'
  | 'erudition'
  | 'harmony'
  | 'nihility'
  | 'preservation'
  | 'abundance'
  | 'remembrance'
  | 'elation';

type SkillKey =
  | 'basic'
  | 'skill'
  | 'ultimate'
  | 'talent'
  | 'memoSkill'
  | 'memoTalent' // Remembrance only
  | 'elation'; // Elation only

const SKILL_CAP: Record<SkillKey, 6 | 10>; // 6 for basic, memoSkill, memoTalent

type SpeedTarget = ({ min: number } | { under: number }) & {
  inBattle?: true; // the guide counts fight bonuses, so the character page shows less
};

interface GuideBuild {
  source: Source; // same fields as WuWa
  lightCones: { key: string; statsOnly?: true }[]; // statsOnly: wrong Path, listed for its stats
  topSkills: SkillKey[]; // one to three, best first
  relicSets: string[]; // four pieces, any of these is right
  ornamentSets: string[]; // two pieces
  mainStats: {
    body: Stat[];
    feet: Stat[];
    sphere: Stat[] | 'any';
    rope: Stat[] | 'any';
  };
  speed?: SpeedTarget;
  subStats: Stat[];
}

interface Build {
  id: string; // 'castorice'
  characterKey: string;
  label?: string; // only when a character has several builds
  guides: [GuideBuild, GuideBuild];
}

interface Team {
  id: string;
  name: string;
  mode: 'chaos' | 'fiction' | 'shadow' | 'arbitration';
  fight: 1 | 2 | 3;
  season: string; // 'Echo of Darkness'
  reviewBy: string; // YYYY-MM-DD, the season's end
  source: Source;
  evidence: { kind: 'players'; sample: number; rank: number };
  members: { characterKey: string; buildId: string }[]; // four, damage dealer first
}
```

Light cones carry `path` and, where it applies, `buyable: 'battle-pass' | 'shop'` with its own `Source`. Member lists are fixed line-ups, unlike WuWa's slots with options, because the source counts exact teams.

### 2.6 What can be shared with WuWa

[ADR-0029](../adr/0029-each-game-is-its-own-module.md) says games do not import from each other, and repeated code is extracted once HSR is built and the repetition is real. So HSR starts as its own `src/hsr/`, and extraction is a decision after Slice 4.

| Share now                                                     | Repeat now, extract after Slice 4 if it is still the same          | Never share                                      |
| ------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------ |
| `GameShell`, `src/components/ui`, `safeStorage`, `SourceLink` | `Source` type, "do they agree" helpers, the loop over team members | Game data, skill caps and stops, step rules      |
|                                                               | The next-step card and the checklist grid, if props stay simple    | Saved answers: each game has its own storage key |

No ADR conflict. HSR saves relics, ornaments and Speed per build, as WuWa does for gear.

## 3. Questions for the owner

**Q1. Which team first?** Recommended: **Castorice, Evernight, Cyrene, Hyacine**. It is the clear first choice in a regular fight, and both guides agree on the best light cone, the top three skills and at least one relic and ornament set for all four. It also tests everything new in HSR: pet skills, two gear sets, and a Speed ceiling. If she does not own them, use the Silver Wolf LV.999 or Himeko Nova team, whichever she owns.

⚠️ The weak point is age: Icy Veins last updated Evernight, Cyrene and Hyacine between September and November 2025. Prydwen updated all four on 31 May 2026. The Silver Wolf team's guides are newer, but that team is for the bonus fight.

**Q2. Should Speed be its own step?** The mock-up puts it after both gear sets. It stops the app calling a character finished when her Speed breaks the build, as with Castorice. Without it, Speed becomes a note under smaller stats and the form has one question less.

**Q3. Should a free light cone come earlier?** The approved order puts "buy a weapon" after all gear. In HSR the shop ones cost only in-game currency, so waiting for finished relics is slow advice. Recommended: move free ones up to step 2 and leave the battle pass at step 5. The mock-up keeps the approved order until she decides.

Also open to change after trying the mock-up: the skill stops, and bonus abilities before skill levels.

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

# Phase 0: One team, end to end

## Slice 1: One team's data

**Files:** `src/hsr/types.ts`, `src/hsr/data/{characters,lightCones,sets,builds,teams}.ts`, `src/hsr/data/data.test.ts` · **Size:** M

Re-read both guides and record `checkedOn`. Do not copy the mock-up's lists across: they already merge the two guides.

| Check that blocks bad data                                                         | Product scope rule |
| ---------------------------------------------------------------------------------- | ------------------ |
| Every fact has an https source and both dates; teams also a season and sample size | 1, 3               |
| Every build has two guides from different websites                                 | 2                  |
| Every key points at something that exists                                          | 4                  |
| Light cone Path matches the character's Path, unless marked `statsOnly`            | 4                  |
| Memosprite skills only on Remembrance, Elation Skill only on Elation               | 4                  |
| Stops rise and never pass the cap for that skill                                   | 4                  |
| Relic sets and ornament sets are not mixed up                                      | 4                  |
| Each main stat is one that slot can have                                           | 4                  |
| Four different characters, and each build belongs to its character                 | 4                  |
| `reviewBy` is later than the team source's `checkedOn`                             | 5                  |

A second reader compares the file with both sites before merge, as in WuWa Slice 2.3. Here a fresh agent can read both, in the small batches above.

⚠️ The list of main stats per slot needs a page we can actually open. Prydwen's relics page refused us, so find a second source in this slice.

## Slice 2: Ranking

**Files:** `src/hsr/compare.ts`, `src/hsr/rank.ts`, `src/hsr/words.ts`, tests beside each · **Size:** M

Same function names as WuWa, so a later extraction is easy to judge. No React or storage. Tests first:

- One per row of 2.3, one per rule in 2.4, and a blank at every question.
- A skill that stops at 6 is never asked to go to 8.
- Speed 95 fails "under 95". Speed 180 passes "at least 180".
- Doing each step over and over always ends at "in good shape". The mock-up already checks this for all 12 characters.

## Slice 3: Saved answers

**File:** `src/state/hsrAccount.ts` · **Size:** S

```ts
interface HsrAccount {
  characters: Record<
    string,
    {
      level?: number;
      lightCone?: string; // light cone key, or 'other'
      spareLightCone?: string; // light cone key, or 'none'
      bonusAbilities?: boolean; // all three
      skills: Partial<Record<SkillKey, number>>;
    }
  >;
  gear: Record<
    string,
    {
      // by build id
      relicSet?: boolean;
      relicStats?: boolean;
      ornamentSet?: boolean;
      ornamentStats?: boolean;
      speed?: number;
    }
  >;
  lastTeam?: string;
}
```

Same `persist` and `safeStorage` pattern as WuWa, with its own storage key.

## Slice 4: The screen

**Files:** `src/hsr/HsrView.tsx` and parts, `src/components/GameShell.tsx` · **Size:** M

- Rebuild the mock-up in React. Six boxes per character: level, light cone, skills, relics, ornaments, Speed. Two columns on a phone, one row from 960 px.
- Leave out the sample account. Keep the `our own pacing` label.
- Reuse WuWa's states for `Guides disagree`, missing guides and old guides.
- HSR loads as its own chunk. Run `npm run size:check`, and check 320, 375, 768 and 1440 px.
- Replace `HSR is coming soon` in the shell, delete `prototypes/hsr`, and add the HSR words to `CONTEXT.md`.

# Phase 1: Every current team

- **Slice 5, more teams (L).** The top few teams for each Memory of Chaos fight, teams she can field first. One team per pull request.
- **Slice 6, other modes and expiry (M).** Pure Fiction, Apocalyptic Shadow and Anomaly Arbitration, from Prydwen's sister pages. Each mode has its own season dates. After `reviewBy`, a team is marked out of date and no longer recommended.
- **Slice 7, keep it fresh (S).** An HSR section in the patch runbook.

**Cut line:** if time runs short, stop after Slice 4 plus the teams she actually plays.

## Implementation notes

- ⚠️ In-game skill levels can read above the cap when she owns extra copies. The form's last option is "10+" or "6+", so those count as done.
- ⚠️ Hyacine's 200 Speed is counted during a fight, and the character page can show less. The screen says it is a rough check.
- Light cones get stronger with duplicates, and some guides rank those separately. Phase 1 ignores this, and also ignores light cone level.
- Two teammates can be told to use the same spare light cone. The app does not know how many copies she owns.
- The level target and skill costs rest on older pages (2023 to 2025). Re-check them in Slice 1.
- No damage percentages, including the ones both guides print. Datamined files are not shipped.
