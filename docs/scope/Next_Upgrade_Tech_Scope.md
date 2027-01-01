# Next Upgrade: Tech Scope (WuWa, phases 0 and 1)

Status: **approved by the owner** (2027-01-01). Slices 1 to 5b are built.
Product scope: [Next_Upgrade_Product_Scope.md](Next_Upgrade_Product_Scope.md). The mock-up it came from was deleted in Slice 5.

Covers the WuWa tab only. HSR, Genshin's new layout and phase 2 damage numbers each get their own tech scope once WuWa has shipped, so they can reuse what it teaches.

## 1. Overview

Sizes: S is one or two files, M is a few files with tests, L is mostly data entry and checking. Each slice is one pull request that works on its own.

**Phase 0: one WuWa team, end to end, with real data**

| Slice | What the owner can do after it           | Main files                                                | Size | Needs |
| ----- | ---------------------------------------- | --------------------------------------------------------- | ---- | ----- |
| 1     | Switch between WuWa, HSR and Genshin     | `src/components/GameShell.tsx`, `src/main.tsx`, ADR, docs | M    |       |
| 2     | Nothing visible: checked data for a team | `src/wuwa/types.ts`, `src/wuwa/data/`, data tests         | M    | Q1    |
| 3     | Nothing visible: the ranking, tested     | `src/wuwa/compare.ts`, `src/wuwa/rank.ts`                 | M    | 2, Q2 |
| 4     | Nothing visible: answers that are saved  | `src/state/wuwaAccount.ts`                                | S    | 2     |
| 5     | Use the whole screen for that team       | `src/wuwa/WuwaView.tsx` and parts                         | M    | 1 - 4 |

**Done on 2027-01-01.** The owner's account passed every check, so the tab had nothing to say. That added Slice 5b.

| Slice | What the owner can do after it                         | Main files                                      | Size | Needs |
| ----- | ------------------------------------------------------ | ----------------------------------------------- | ---- | ----- |
| 5b    | See which substat or weapon helps most, from her stats | `src/wuwa/gains.ts`, `src/wuwa/GainsList.tsx`   | M    | 5     |
| 5c    | See which single echo to replace                       | needs each echo's substats: card image or typed | M    | 5b    |

**Slice 5d, added and built on 2027-01-01:** a team for each fight in Whimpering Wastes and Endstate Matrix (`src/wuwa/modes.ts`, `src/wuwa/ModePlan.tsx`).

- Game8 says which teams suit a fight, what to equip and how often a character can fight. Prydwen gives the teammates.
- In Endstate Matrix, Prydwen's Tower of Adversity tier orders teams that no boss is named for, since both modes are boss fights. That is our choice, not Game8's. Teams a later boss wants are held back, and a main damage dealer never faces a boss that resists them unless Game8 names the team.
- It fills as many fights as it can, in order. A slot goes to the player's own pick, then whoever has more fights left, then anyone at level 80 with top skills at 8 or more, then the guide's order.
- Game8's two notes on Infinite Torrents resistances contradict each other, so the plan does not use them.

Slice 5b compares a character with themselves, so skill multipliers, enemy defence and resistance cancel out. What is left is average crit: `1 + rate x (damage - 1)`. It adds the echo set's Crit Rate and The Shorekeeper's buff, both at full uptime. Weapon scores are Prydwen's own calculation for this team. Not covered yet: ATK% and skill damage substats, which need the full stat page, and any check against a real in-game reading. A percentage shows only where the estimate agrees with [a simulation](../research/wuwa-guide-check.md#compared-with-a-simulation); otherwise only the order shows.

**Phase 1: WuWa ready for every current team**

| Slice | What the owner can do after it                                  | Main files                             | Size | Needs |
| ----- | --------------------------------------------------------------- | -------------------------------------- | ---- | ----- |
| 6     | Pick any top team in either endgame mode                        | `src/wuwa/data/`                       | L    | 5     |
| 7     | See when teams are out of date, and one character in two builds | `src/wuwa/teams.ts`, `WuwaView.tsx`    | M    | 6     |
| 8     | Rely on it next patch                                           | `docs/runbooks/patch-refresh.md`, docs | S    | 7     |

**Cut line:** if time runs short, stop after Slice 5 plus the teams the owner actually plays.

## 2. Core rules

### 2.1 Ranking

Input: a team in slot order (main damage dealer first), the saved answers, the builds. Output: one step.

```text
for each owned character in the team, in slot order:
  take the FIRST that applies:
    1 level below 80                                     -> raise to 80
    2 weapon not on either guide's list, listed one owned -> equip it
    3 any agreed top skill below target                  -> raise to the next stop, together
    4 gear set wrong                                     -> switch set, with its main stats
      set right, main stats wrong                        -> fix main stats
    5 weapon not listed, none owned, one is buyable      -> buy or craft it
    6 nothing above                                      -> smaller stats
the first character whose step is 1 to 5 wins
if none, and the main damage dealer is below 90      -> raise them to 90
if none of those, show "in good shape" with step 6
```

A blank answer stops that character at that point with "Tell us ...". It is never read as zero.

| Skills now | Stops 6, 8, 10 | Step shown                      |
| ---------- | -------------- | ------------------------------- |
| 6, 6, 4    | next is 6      | Raise the third skill to 6      |
| 6, 6, 6    | next is 8      | Raise the top three skills to 8 |
| 10, 9, 10  | next is 10     | Raise the second skill to 10    |
| 10, 10, 10 | none           | Done, go on to gear             |

### 2.2 Comparing two guides

Each build keeps both guides' answers, side by side. Nothing is merged by hand.

| Part                | They agree when                         | If not                                                                                                                                                                                              |
| ------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Weapon              | They name the same best weapon          | Lists are not equally long, so a missing weapon is not a disagreement. Wearing one from either list counts as fine. If several are owned, suggest one on both lists first                           |
| Top skills          | Every top skill is in both guides       | Rank uses only the shared skills, so it may raise one or two instead of three. A guide that names fewer than three is not a disagreement. Otherwise the box shows `Guides disagree` with both lists |
| Gear set            | They share at least one recommended set | No gear step is given. The box shows `Guides disagree` with both                                                                                                                                    |
| Main stat, per cost | They share at least one stat            | That cost shows `Guides disagree`. The other costs still count                                                                                                                                      |

A character with one guide is used as it is and marked `One guide: Prydwen`. A character with none gets `No build data for this character yet.` and is left out of the ranking.

### 2.3 Data shapes

```ts
type SkillKey = 'basic' | 'skill' | 'forte' | 'liberation' | 'intro';

interface Source {
  name: string;
  url: string; // https
  checkedOn: string; // YYYY-MM-DD, when it was read
  updatedOn: string; // the guide's own date
  gameVersion?: string; // only some guides say
}

interface GuideBuild {
  source: Source;
  weapons: string[]; // weapon keys, best first
  topSkills: SkillKey[]; // one to three, best first
  sets: string[]; // any of these is right
  mainStats: { cost4: Stat[]; cost3a: Stat[]; cost3b: Stat[]; cost1: Stat[] };
  subStats: Stat[];
}

interface Build {
  id: string; // 'mornye-healing'
  characterKey: string;
  label?: string; // 'healing build', only when a character has several
  guides: [GuideBuild, GuideBuild?]; // one is marked on screen
}

interface Team {
  id: string;
  name: string;
  tower?: 'T0' | 'T0.5'; // its group in each mode
  wastes?: 'T0' | 'T0.5';
  gameVersion: string;
  reviewBy: string; // YYYY-MM-DD, after this the team is out of date
  source: Source;
  evidence: { kind: 'expert' } | { kind: 'players'; sample: number };
  slots: { options: { characterKey: string; buildId: string }[] }[]; // three, damage dealer first
}
```

Weapons carry `type` and, where it applies, `buyable: 'battle-pass' | 'craft'` with its own `Source`.

## 3. Decisions (owner, 2026-12-31)

**Q1. Second guide: try Mobalytics beside Prydwen.** The official page is linked, never copied. Compared for the Phase 0 team by an agent in a browser, before it had read the terms below:

| Character        | Best weapon | Gear set and main stats | Top skills both guides share                   |
| ---------------- | ----------- | ----------------------- | ---------------------------------------------- |
| Hsin (Unison)    | Same        | Match                   | All three: Forte, Liberation, Intro            |
| Suoming (Unison) | Same        | Match                   | Two: Forte and Intro. They differ on the third |
| The Shorekeeper  | Same        | Match                   | One: Intro. Mobalytics ranks only that one     |

⚠️ [Mobalytics' terms](https://mobalytics.gg/terms/) allow personal, non-commercial use and bar reading the site with software, agents or crawlers other than ordinary web browsers. So **a person reads Mobalytics pages, not an agent**. Prydwen has terms too, see the 2027-01-02 update below. If this is too much work past Phase 0, pick another second guide before Slice 6.

**Q2. Skill stops: yes.** 6 and 8 are the app's own pacing and are labelled so. 10 is the [game's cap](https://game8.co/games/Wuthering-Waves/archives/455396).

**Update, 2027-01-01.** New characters use Prydwen alone. Mobalytics needs a person to read it, and the owner should not have to. The other sites we checked copy Prydwen, block software, or rank skills for another role. The first three characters keep both guides.

**Update, 2027-01-02.** ⚠️ [Prydwen's terms](https://www.prydwen.gg/terms) exist after all. They allow personal, non-commercial use and say you may not "scrape, crawl, or otherwise extract data in bulk". The 22 characters already in the app and the nine in batch 3 were read by an agent, batch 3 with a script. **The owner decided the same day** that reading single character pages for the build facts is not bulk extraction. So: one page at a time in Chrome, character pages only, build facts in our words, a link on each, and stop if the site refuses. This is the owner's reading of the terms. Prydwen has not been asked.

- Level target (owner, 2027-01-01): 80 for everyone, then 90 for the main damage dealer only, once nobody on the team has another step. 80 is our own rule of thumb and is labelled so.

**Q3. Phase 0 team: Hsin, Suoming, The Shorekeeper.** Prydwen's Hsin Unison team, top group (T0), Tower of Adversity.

# Phase 0: One team, end to end

## Slice 1: Game tabs

**Files:** `src/components/GameShell.tsx` (new), `src/main.tsx`, `src/components/App.tsx`, `docs/adr/`, `README.md`, `CONTEXT.md` · **Size:** M

### 1.1 Shell

`GameShell` shows the tabs. Lazy-load each game from Slice 5, when there are two to split. `App` stays as it is and becomes the Genshin tab.

```tsx
const WuwaView = lazy(() => import('../wuwa/WuwaView')); // NEW
const GenshinApp = lazy(() => import('./App'));
```

- A game stays mounted (hidden) after its first visit, so switching tabs does not lose a finished optimiser run.
- Reuse `Segmented` for the tabs. It already handles arrow keys and focus.
- HSR showed `HSR is coming soon` until its own tab was built. WuWa showed the same until Slice 5.

### 1.2 Which tab opens

1. A shared build link (`?b=`) or `?game=genshin` opens Genshin.
2. Otherwise the last tab used, saved through `safeStorage`.
3. Otherwise WuWa. **Until Slice 5 ships, the default stays Genshin**, so the live site never opens on an empty page.

⚠️ `App` puts the page title, skip link and `<main>` on the page. The shell must not add second copies.

### 1.3 Decision record and docs

- New ADR: each game is its own module under `src/`, sharing only `src/components/ui`, `safeStorage` and the shell. No `GameAdapter` interface returns: WuWa has no optimiser, so the two games share almost no logic. Take the next free number when writing it, as another session may add one first.
- Update [ADR-0012](../adr/0012-collapse-gameadapter-seam-to-concrete-adapter.md) with a pointer, remove the README multi-game non-goal, list the ADR in `knowledge/index.md`.
- Add to `CONTEXT.md`: resonator, echo, echo set, cost, main stat (WuWa), forte, build (WuWa), step, skill stop.

**Done when:** all existing `App` tests pass unchanged, and new tests cover the three opening rules.

## Slice 2: One team's data

**Files:** `src/wuwa/types.ts`, `src/wuwa/data.ts`, `src/wuwa/data.test.ts` (one file until Slice 6 needs more) · **Size:** M

### 2.1 Enter the data

Characters, weapons and sets used by the Phase 0 team only, with the shapes from 2.3. Do not copy the mock-up's lists across: re-read both guides and record `checkedOn`.

### 2.2 Tests that block bad data

| Check                                                                                | Product scope rule |
| ------------------------------------------------------------------------------------ | ------------------ |
| Every fact has an https source and both dates; teams also a version                  | 1                  |
| Every build has two guides from different websites                                   | 2                  |
| Every key points at something that exists                                            | 4                  |
| Weapon type matches the character's weapon type                                      | 4                  |
| One to three different top skills, at least one shared. Stops rise and never pass 10 | 4                  |
| Three slots, and a line-up of three different characters can be made                 | 4                  |
| Each team option's build belongs to that character                                   | 4                  |
| `reviewBy` is later than the team source's `checkedOn`                               | 5                  |

### 2.3 Catch typing mistakes

These tests prove the data is well formed, not that it is true. Before merge, the facts are read a second time and compared with our file. A fresh agent does this for Prydwen, given only the links. For Mobalytics the owner compares one short list per character with the page. The result goes in [the guide check](../research/wuwa-guide-check.md).

## Slice 3: Ranking

**Files:** `src/wuwa/compare.ts`, `src/wuwa/rank.ts`, `src/wuwa/words.ts`, tests beside each · **Size:** M

### 3.1 Pure functions

```ts
compareGuides(build: Build): AgreedBuild;
lineup(team: Team, owned: Set<string>): Lineup; // first owned option per slot, no repeats
firstStep(character, answers, agreed): Step;
nextStep(lineup, answers, builds): Step | null;
describe(step: Step): { action: string; hint?: string; why: string; sources: Source[] };
```

No React and no storage in these files. Words live apart from logic so the copy can change without touching the ranking.

### 3.2 Tests

- One test per row of 2.1 and 2.2, written before the code.
- A blank at each of the four questions asks for that question.
- The damage dealer's step 5 beats a teammate's step 1, as the owner decided.
- Marking each step done, over and over, always ends at "in good shape" and never repeats a step.

## Slice 4: Saved answers

**File:** `src/state/wuwaAccount.ts` · **Size:** S

```ts
interface WuwaAccount {
  characters: Record<
    string,
    {
      level?: number;
      weapon?: string; // weapon key, or 'other'
      spareWeapon?: string; // weapon key, or 'none'
      skills: Partial<Record<SkillKey, number>>;
    }
  >;
  gear: Record<string, { set?: boolean; mainStats?: boolean }>; // by build id
  lastTeam?: string;
}
```

- A character key being present means she owns them.
- Skills are saved by name, not by position. ⚠️ The mock-up saved "top skill 1, 2, 3", which breaks as soon as a character has two builds with different top skills.
- Gear is saved per build, level, weapon and skills per character.
- Copy the pattern in `src/state/roster.ts`: `persist`, `safeStorage`, `version: 1`, and drop only the bad row when saved data does not fit.

## Slice 5: The screen

**Files:** `src/wuwa/WuwaView.tsx`, `NextStepCard.tsx`, `TeamPicker.tsx`, `Checklist.tsx`, `AnswerEditor.tsx` · **Size:** M

### 5.1 Build it from the mock-up

Same structure and wording as the mock-up, rewritten in React with the app's own classes and components (`SourceLink`, `Callout`, `cn`). Follow `docs/design-system.md`: 44px controls, `.focus-ring`, and one always-present status region that reads out the next step when it changes.

Leave out: the sample account and the `placeholder target` labels. A first visit asks her to pick a team, then opens the first unanswered box.

### 5.2 New states the mock-up did not have

| State                     | Shown                                                                    |
| ------------------------- | ------------------------------------------------------------------------ |
| Guides disagree           | `Guides disagree` in the box, both answers with links in the open editor |
| Fewer than two guides     | `No build data for this character yet.`                                  |
| Guide older than the game | `Written for version 3.6`, or the guide's date if it gives no version    |
| Browser cannot save       | Works until the page is closed, which `safeStorage` already handles      |

### 5.3 Tests and checks

- One test clicks through: pick a team, answer everything, mark steps done, reload, answers still there.
- Check in a browser at 320, 375, 768 and 1440 px.
- Run `npm run size:check`. WuWa must load as its own chunk. If the total passes the 5% limit, update the baseline on purpose and say so in the pull request.
- Make WuWa the default tab and delete the mock-up.

# Phase 1: Every current team

## Slice 6: The rest of the data

**Files:** `src/wuwa/data/` · **Size:** L

- Teams from Prydwen's top two groups (T0 and T0.5), for Tower of Adversity and Whimpering Wastes. Teams the owner can field go first.
- Work in batches, with the second read from 2.3 every time.
- [x] Batch 1 (2027-01-01): the Hiyuki, Yangyang: Xuanling and Qingxiao teams, eight characters.
- [x] Batch 2 (2027-01-01): Jingran, Phrolova, Sigrika, Hsin Flare, Luuk Herssen, Suoming and both Aemeath teams. That is every T0 and T0.5 team for both modes: 12 teams, 22 characters.
- One-guide builds live in `src/wuwa/soloBuilds.ts`. A character gets one build per role, such as Denia for Tune Strain and for Fusion Burst. Saved gear is per build.
- A slot with more than one option has a `Use [name]` button. The pick is saved per team. The default is the first owned option.
- Once a team is picked, the others fold under `Change Team`.
- [x] Batch 3 (2027-01-02): the second choices Mortefi, Lupa, Sanhua, Buling, Verina, Lily, Cantarella, Roccia and Rebecca, and Lucilla beside Sigrika. 31 characters now.
- [x] Batch 4 (2027-01-02): the 22 teams below the top two groups, and 23 characters. 34 teams and 54 characters now. Mode plans do not use these teams.
- Left out, because nobody has checked which build they need there: Phrolova beside Yangyang: Xuanling, Sigrika beside Phrolova, Lucilla, Qiuyuan and Denia beside Galbrena, Denia beside Brant, and Anna beside Camellya.
- A build can carry `setNote`, when a character's usual set is wrong for this team. Denia and Chisa have one.

## Slice 7: Expiry and characters with two builds (done 2027-01-01)

**Files:** `src/wuwa/rank.ts`, `src/wuwa/TeamPicker.tsx` · **Size:** M

### 7.1 Out-of-date teams

After `reviewBy`, a team moves to the bottom marked `Out of date (version 4.0)` and is no longer recommended. She can still open it, because the character builds have their own dates.

Pass today's date into the function instead of reading the clock inside it, so tests can set it.

### 7.2 One character, two builds

Done with Slice 6: a character shows the build for the picked team, and a set change says `Keep the old echoes too: the [other] team needs a different set.`

### 7.3 Team order

Teams she can fully field first, then fewest missing. Same order as the source within each group.

## Slice 8: Keep it fresh

**Files:** `docs/runbooks/patch-refresh.md`, `README.md`, `CHANGELOG.md`, `ROADMAP.md` · **Size:** S

Add a WuWa section to the runbook: re-read the tier list, set new `reviewBy` dates, re-check changed builds, add new characters. Then `/code-review`, and release.

## Implementation notes

- ⚠️ Another session owns `src/damage`, `src/game`, `src/optimizer` and `scripts`. Nothing here touches them.
- ⚠️ `weapon: 'other'` with no spare answer is a blank, not "owns nothing".
- ⚠️ When the set is wrong, do not ask about main stats. When it becomes right, the main stat answer counts again.
- Two characters may both be told to use the same spare weapon. Phase 1 does not solve this, since it does not know how many copies she owns.
- Opening on WuWa means visitors to the public site see the WuWa tab first, not the optimiser. That is what the product scope asks for. The README should link straight to the Genshin tab for portfolio readers, so the shell also accepts `?game=genshin`.
- No damage percentages anywhere in phases 0 and 1, including scores copied from guides.
- Teams are typed in by a person. There is no scraper.
