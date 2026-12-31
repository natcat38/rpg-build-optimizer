# HSR damage: what we can check against (researched 2026-12-31)

**Version note (read):** 4.8 has been live since 2026-12-23; 4.7 ran from 2026-11-11. [4.8 notice](https://www.hoyolab.com/article/47911800)
Labels: **[R]** read at the URL, **[I]** inferred, **[S]** search-result summary only (page refused fetching).
Refused automated fetches, not retried: Fandom (402), Prydwen (403), wikiwiki.jp (403), game8.jp (403).

## Source keys

- **A** Arkkus, player tests with screenshots, pre-release era [I] [doc](https://docs.google.com/document/d/e/2PACX-1vQ9M7q5jLz9DKkTRlsGiB8RGYyPQyhShbuTbrVPQ7-Ke4_U787MfWzr2NjY-KrQo5Ota4Lj3JrFyge9/pub) [R]. [KQM SRL](https://github.com/KQM-git/SRL/blob/master/docs/combat-mechanics/damage/damage-formula.md) says it is based on A [R]; Prydwen repeats A's Tingyun numbers [S]. A + SRL + Prydwen = ONE source.
- **N** Nable, player tests with screenshots, 2023-05-14 [HoYoLAB](https://www.hoyolab.com/article/18525394) [R]
- **G** PandaFlyh guide, game 3.0, 2025 [HoYoLAB](https://www.hoyolab.com/article/36700608) [R] (may derive from A [I])
- **F** fribbels [damageCalculator.ts](https://github.com/fribbels/hsr-optimizer/blob/main/src/lib/optimization/engine/damage/damageCalculator.ts) [R]
- **S** simimpact/srsim [damage.go](https://github.com/simimpact/srsim/blob/main/pkg/engine/combat/damage.go), [weakness_break.go](https://github.com/simimpact/srsim/blob/main/internal/global/common/weakness_break.go) [R]
- **L** nouslab [calc.js](https://github.com/Yeh0706/nouslab/blob/main/calc.js) [R]
- **W** HoYoWiki [1099](https://wiki.hoyolab.com/pc/hsr/entry/1099), [2522](https://wiki.hoyolab.com/pc/hsr/entry/2522) [R] (official host; authorship of text unknown)
  F, S, L are separate codebases, but whether their authors worked the formulas out separately is unknown.

## 1. Formula, factor by factor

Direct hit = base x crit x DMG boost x DEF x RES x vulnerability x DMG reduction x toughness (x true-DMG add-on)

| Factor                                                                                                                                  | Rule                                                                                                                                                                      | Agreeing sources                     | Measured reading?             |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ----------------------------- |
| Base                                                                                                                                    | multiplier x (ATK, HP or DEF) + flat                                                                                                                                      | A, G, F, S                           | yes (ATK only)                |
| Stat                                                                                                                                    | (character base + light cone base) x (1 + %) + flat                                                                                                                       | A, G                                 | no                            |
| DMG boost                                                                                                                               | 1 + element + all + DoT + other, additive                                                                                                                                 | A, N, F, S                           | yes                           |
| Crit                                                                                                                                    | 1 + CRIT DMG when it crits, else 1                                                                                                                                        | A, G, F, S                           | **no**                        |
| DEF                                                                                                                                     | 1 - DEF/(DEF + 200 + 10 x attacker lv); enemy DEF = 200 + 10 x lv                                                                                                         | A, N, F, S                           | yes                           |
| DEF shred, ignore                                                                                                                       | additive with each other, cut enemy DEF, floor 0                                                                                                                          | A, F, L                              | **no**                        |
| RES                                                                                                                                     | 1 - (RES - PEN); 0% if weak, 20% normal                                                                                                                                   | A, N (F default 20%)                 | yes (PEN: **no**)             |
| RES limits                                                                                                                              | -100% to 90%; resisted element often 40%                                                                                                                                  | limits A, F, S; 40% A only           | no                            |
| Vulnerability                                                                                                                           | 1 + sum of "DMG taken"; total capped at 350%                                                                                                                              | A, F, S                              | **no**                        |
| DMG reduction                                                                                                                           | product of (1 - each)                                                                                                                                                     | A, G, S, L; F has no such term       | no                            |
| Toughness                                                                                                                               | 0.9 while bar is up, 1.0 broken                                                                                                                                           | A, N, F, S                           | yes                           |
| Weaken                                                                                                                                  | 1 - Weaken                                                                                                                                                                | **A lineage only**                   | no                            |
| Break level value                                                                                                                       | 3767.5533 at attacker lv80                                                                                                                                                | F, L, W (rounded 3767)               | lv60 only (N)                 |
| Break element                                                                                                                           | Phys/Fire 2, Wind 1.5, Ice/Lightning 1, Quantum/Imaginary 0.5                                                                                                             | N, S, L, W                           | 3 of 7 (N)                    |
| Break hit                                                                                                                               | level value x element x toughness term x (1+Break Effect) x DEF x RES x vuln x 0.9                                                                                        | N, S, F, L, W                        | yes (N)                       |
| Super Break                                                                                                                             | level value/10 x toughness reduced x (1+BE) x conversion x boost x DEF x RES x vuln                                                                                       | F, L (**code only**)                 | **no**                        |
| DoT (skill)                                                                                                                             | direct formula, no crit                                                                                                                                                   | A, N, F                              | yes (N)                       |
| Break DoT base                                                                                                                          | Burn 1x level value; Shock 2x; Wind Shear 1x per stack; Bleed min(7% elite or 16% HP, 2x level x toughness term); Entanglement 0.6x per stack x toughness term; Freeze 1x | N, S, L                              | Bleed, Wind, Entanglement (N) |
| Elation                                                                                                                                 | 2 x 3767.5533 x multiplier x (1+Elation) x (1+5P/(P+240)) x (1+Merrymaking) x DEF x RES x vuln x toughness x crit; no DMG boost                                           | F, L; Punchline term also Fandom [S] | **no**                        |
| True DMG                                                                                                                                | extra share of damage dealt, no further factors                                                                                                                           | F, L                                 | **no**                        |
| Additional DMG                                                                                                                          | direct formula, can crit                                                                                                                                                  | **F only**                           | no                            |
| Memosprite                                                                                                                              | direct formula, may scale on owner's stats                                                                                                                                | **F only**                           | no                            |
| **Toughness units trap (read in code and W; conversion is [I]):** three scales exist.                                                   |
| Break term is `0.5 + T/120` (N, S, F; T=30 is one basic attack), `0.5 + T/40` (L; T=10), or `(T+20)/40` (W 2522).                       |
| These agree after converting units. F mixes them: enemy max toughness in /120 units (default 360), per-hit toughness in basic=10 units. |
| W 1099's formula text `(T+2)` omits a /4 that its own level table includes. Do not copy it.                                             |

## 2. Reference cases (published in-game readings)

I read every "shown" number from the article screenshots, except where noted. Author's arithmetic is theirs, not mine.
All A rows: enemy level = attacker level, no crit. Source A, undated, pre-release [I] (game launched 2023-04-26).

| #   | Who             | ATK  | Mult | DMG% | Lv      | RES factor | Tough | Shown total                 |
| --- | --------------- | ---- | ---- | ---- | ------- | ---------- | ----- | --------------------------- |
| 1   | Tingyun basic   | 1062 | 60%  | 35.8 | 50 v 50 | 0.8        | 0.9   | 312                         |
| 2   | Tingyun         | 1062 | 60%  | 35.8 | 50 v 50 | 0.8        | 1.0   | 346                         |
| 3   | Tingyun         | 1062 | 60%  | 35.8 | 50 v 50 | 1.0        | 0.9   | 390 (author got 389.4)      |
| 4   | Tingyun         | 1352 | 60%  | 35.8 | 50 v 50 | 1.0        | 1.0   | 551                         |
| 5   | Qingque basic   | 1432 | 70%  | 43.6 | 50 v 50 | 0.8        | 0.9   | 518                         |
| 6   | Qingque         | 1432 | 70%  | 43.6 | 50 v 50 | 1.0        | 0.9   | 648                         |
| 7   | Qingque         | 1776 | 70%  | 43.6 | 50 v 50 | 1.0        | 1.0   | 893                         |
| 8   | Gepard basic    | 713  | 60%  | 3.2  | 50 v 50 | 1.0        | 1.0   | 221 (popups 110 + 110)      |
| 9   | March 7th basic | 130  | 50%  | 0    | 16 v 16 | 1.0        | 0.9   | 29 (total 49 less 20 break) |

N rows, [article](https://www.hoyolab.com/article/18525394), 2023-05-14, version not stated (1.0 [I]):

| #   | Case                    | Inputs                                                             | Shown (author's figure)           |
| --- | ----------------------- | ------------------------------------------------------------------ | --------------------------------- |
| 10  | Serval Shock DoT        | lv60 v Antibaryon lv49; ATK 1820; 52%; DMG 20.6%; RES .8; tough .9 | 441 (441.29)                      |
| 11  | Hook Burn DoT           | lv40 v Voidranger lv49; ATK 1294; 30%; DMG 52.3%; RES .8; tough .9 | 198 (197.94)                      |
| 12  | Trailblazer break Bleed | lv60 v Guardian Shadow lv50; HP about 35245; 7%; BE 70.6%          | 2019 (2018.9)                     |
| 13  | Sushang break Bleed     | lv4, same boss; BE 31.1%; toughness term 3                         | 122 (121.8)                       |
| 14  | Quantum break           | BE 4.6%; lv60 value 1640; term 1                                   | 412 (411.7)                       |
| 15  | Physical break          | BE 42.5%; lv60; term 1                                             | 2244 (2243.5)                     |
| 16  | Wind break              | BE 35.3%; lv60; term 3                                             | 4794, partly overlapped (4792.86) |
| 17  | Wind Shear break DoT    | BE 35.3%; lv60; 3 stacks; term 1                                   | 3551 (3550.27)                    |
| 18  | Entanglement DoT        | BE 4.6%; lv60; 4 stacks; term 1                                    | 2197 (2195.76)                    |
| 19  | Entanglement DoT        | BE 4.6%; lv60; 5 stacks; term 3                                    | 8240 (8234.11)                    |

Full stated inputs: **13** (1-13). Rows 14-19 give enemy level only through the DEF factor 0.5333, so lv50 is [I].
Excluded: N's Sampo Wind Shear (popups 65 and 65 against a two-stack figure of 126.95; ambiguous).
None found for: crit, any level-80 attacker, DEF shred, vulnerability, RES PEN, Super Break, Elation, True DMG.

## 3. Outside engines

| Engine                                                                         | Licence                         | Last push  | 4.7                               | Script?                                             |
| ------------------------------------------------------------------------------ | ------------------------------- | ---------- | --------------------------------- | --------------------------------------------------- |
| [fribbels/hsr-optimizer](https://github.com/fribbels/hsr-optimizer)            | MIT                             | 2026-12-30 | yes (AeonAha.ts; 4.8 commits too) | yes [I]: vitest in CI, needs Node 26; not run by me |
| [nouslab](https://github.com/Yeh0706/nouslab)                                  | MIT file (GitHub: unrecognised) | 2026-10-31 | no [I]                            | yes [I]: one plain JS file                          |
| [srsim](https://github.com/simimpact/srsim)                                    | none                            | 2025-02-06 | no                                | Go; no Elation                                      |
| [HSR-Battle-Simulator](https://github.com/nv2rdwzksh-eng/HSR-Battle-Simulator) | none                            | 2026-12-13 | unknown                           | Python                                              |

Best: fribbels. Caveats [R]: crit and DoT apply-chance are averaged, so set crit rate to 0 or 1 and apply-chance to 1 to match one reading;
no enemy DMG-reduction or Weaken term; no dedicated break-DoT type. Its score tests compare against stored numbers, not in-game readings [I].

## 4. Machine-readable data

| Data                                                                                                   | Licence              | Freshness [R]     |
| ------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| [Mar-7th/StarRailRes](https://github.com/Mar-7th/StarRailRes) characters, light cones, relic sets      | AGPL-3.0             | 4.8, 2026-12-27   |
| [Dimbreath/turnbasedgamedata](https://gitlab.com/Dimbreath/turnbasedgamedata) raw datamine             | no licence file seen | 4.8, 2026-12-24   |
| [EnkaNetwork/API-docs](https://github.com/EnkaNetwork/API-docs/tree/master/store/hsr) store/hsr        | none                 | 4.8.0, 2026-12-23 |
| [fribbels game_data.json](https://github.com/fribbels/hsr-optimizer/blob/main/src/data/game_data.json) | repo is MIT          | 2026-11-27        |

**Terms are a real concern [R]:** Cognosphere's [DMCA notice of 2024-10-10](https://github.com/github/dmca/blob/master/2024/10/2024-10-10-hoyoverse.md) took down Dimbreath/StarRailData,
citing terms that forbid publishing non-public game data and limit use to non-commercial. StarRailRes names that repo as its source.
A repo licence cannot grant HoYoverse's rights [I]. AGPL may bind us if bundled [I]: use it as a CI cross-check, do not ship it.

## 5. How to record a good reading (casual player)

1. Use one character alone. No technique, no teammates, no Ultimate buffs active.
2. Fight in the open world or a Calyx. Avoid Memory of Chaos, Pure Fiction, Apocalyptic Shadow (mode buffs; A got an ATK buff this way).
3. Pick a normal enemy weak to your element. Screenshot its details page (name, level).
4. Prefer a plain light cone and relics with no "when/after" effects; if present, screenshot their text.
5. Before the hit, screenshot Details, More Stats (all of it), the ability text with its level, and the light cone and relics.
6. Use a Basic ATK with the toughness bar still up. Screenshot the **TOTAL DAMAGE** banner, not the popups (A: 218+93 shown, total 312).
7. Note "CRIT Hit" yes or no, and bar broken or not. Take 3 hits. Also screenshot the buff/debuff list at that moment.
8. Then one each: crit, broken enemy, non-weak enemy, DoT tick, break hit, DEF shred, vulnerability, Super Break, Elation.
   Suggested tolerance [I]: 0.5% or 1 point, since stats display rounded. Gaps in rows 1-19 against authors' figures stay under that.

## 6. Unknowns

- Whether 2023 formulas still hold at lv80 in 4.8. No modern reading found.
- Exact rounding and order; whether popups floor.
- Elation at levels other than 80; any reading of it at all.
- How True DMG sources stack; Additional and memosprite edge cases.
- 4.7 additions: Aeonic Authority Max HP suppression [S] (effect on %HP Bleed cap unknown) and Affinitive Eidolons (F has tests; values unchecked).
- Whether enemies exist whose DEF differs from 200 + 10 x level.
- Current in-game terms page did not render, so terms text comes from the DMCA notice.
