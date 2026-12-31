# Wuthering Waves 4.0: what damage can be verified against (researched 2026-12-31)

Labels: [R] read at the URL, [S] search snippet only, [I] inferred by me. No official Kuro damage formula was found [I].
Refused automated fetches, so not used: wutheringwaves.fandom.com/wiki/Damage (402), wutheringwaves.gg guide (403), forum.gamer.com.tw (403), tieba.baidu.com (403).

Source keys (all [R]):

- WT = https://github.com/ryanbenson/wuthering-waves-optimizer (packages/formulas)
- PL = https://github.com/Riley31415/wuwa_calc (src/engine/score/damage.ts). makandz/ and Awesomeplayer165/ forks of it are NOT extra sources
- CH = https://github.com/chuan-hane/wuwa-damage-calculator (README)
- YX = https://github.com/yixiang-fan/WutheringWaves-Calculator (docs/mechanics/v3.5-base-damage.md)
- 17173 = https://news.17173.com/content/03162026/144148795.shtml (in-game tests, 2026-03-16)
- gamersky 202406/1769273, cg.163 6663c6e6..., gamekee 624204 are copies of one 2024 post: ONE source

## 1. Formula

damage = floor( stat x multiplier x (1+bonus) x (1+amplify) x other multipliers x DEF x RES x (1-reduction) x crit )

| Factor                               | Rule                                                                                      | Sources                                                                                  | Status                                                                                            |
| ------------------------------------ | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Scaling stat                         | ATK = (char base + weapon base) x (1+ATK%) + flat echo ATK; HP, DEF alike                 | CH, PL                                                                                   | Agree. Rounding disputed: PL floors the stat, CH uses unfloored [R]                               |
| Multiplier                           | (skill % + added %) x (1 + multiplier bonus); each hit separately                         | WT, PL, YX                                                                               | Agree                                                                                             |
| DMG Bonus                            | element + skill type + other, ADDED into one bracket                                      | WT, CH, PL, YX                                                                           | Agree                                                                                             |
| Amplify / Deepen                     | separate bracket, added within itself                                                     | WT, CH, PL, YX                                                                           | Agree                                                                                             |
| "Special", "Total DMG", "unique amp" | further separate multipliers                                                              | WT (special, total, endgame total), PL (two unique amps)                                 | Both have them; grouping and names differ                                                         |
| Crit                                 | non-crit x total Crit DMG (base 150%); average = 1 + min(CR,1) x (CD-1). Base 150% is [S] | WT, PL, YX                                                                               | Agree                                                                                             |
| Enemy DEF                            | 8 x enemy level + 792 (base 800)                                                          | WT (datamine, issue 791), PL, 17173 (equivalent form)                                    | Agree                                                                                             |
| DEF multiplier                       | (800+8L) / (800+8L + enemy DEF after shred). Same as (100+L)/((100+L)+(99+E)) [I]         | WT, PL, YX, 17173                                                                        | Agree                                                                                             |
| DEF ignore + reduction               | how two of them combine                                                                   | WT, PL: multiply (PL also floors reduced DEF, has a third "DEF pen" subtracted). YX: add | DISPUTED; YX says its rule is unproven                                                            |
| 4.0 base DEF 1600                    | some new enemies; DEF = base x (100+level-1)/100, floored                                 | WT issue 791 only https://github.com/ryanbenson/wuthering-waves-optimizer/issues/791     | SINGLE SOURCE (datamine)                                                                          |
| RES, 0 to 80%                        | 1 - RES                                                                                   | WT, PL, YX, CH                                                                           | Agree                                                                                             |
| RES below 0                          | 1 - RES/2                                                                                 | PL, YX, WT (for shred)                                                                   | Agree for shred. DISPUTED for an enemy whose base RES is negative and unshredded: WT uses 1 - RES |
| RES 80% and up                       | 1 / (1 + 5 x RES)                                                                         | PL, YX ("community consensus, no in-game sample")                                        | WT omits the branch. Unproven in game                                                             |
| Base RES values                      | 10% typical, 40% on the resisted element [S]; 20% physical in Tower                       | 17173 (20% phys); gamersky 300 vs 200 test                                               | Partly sourced. Take per enemy from data                                                          |
| Damage reduction                     | separate (1 - x)                                                                          | PL, CH, YX list it; WT omits it                                                          | Exists (3 sources); values per enemy unknown                                                      |
| Enemy "takes X% more"                | separate multiplier                                                                       | WT issues 827/828 only                                                                   | SINGLE SOURCE, open issue asks for in-game checks                                                 |
| Final rounding                       | floor                                                                                     | PL, CH                                                                                   | CH says unofficial. Case A does not floor to the observed number                                  |
| Random variance                      | none                                                                                      | 17173 readings match within 1 [I]. nfekted claims 93% to 106.5%                          | nfekted alone, likely a fudge for unknown enemies [I]                                             |

### Tune / Off-Tune

The Off-Tune gauge itself does no damage; filling it allows a Tune Break [S https://game8.co/games/Wuthering-Waves/archives/568979].

| Item                                  | Rule                                                                                                                                        | Sources                                            | Status                                                                    |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------- |
| Tune base at level 90                 | 1-cost 716, 3-cost 2149, 4-cost/boss 10027 (WT: 716.22 x 1/3/14)                                                                            | 17173, CH, PL, WT                                  | Agree. Level 70/80 tables: WT and PL agree [I, compared]                  |
| Tune Break                            | base x 1600% x (1+Tune Break Boost%) x DEF x physical RES                                                                                   | 17173, CH (1600%); WT, PL take the % from kit data | Core agrees. CH hard-codes RES 0.8                                        |
| What it ignores                       | ATK, DMG bonus, amplify, crit                                                                                                               | 17173, PL                                          | Agree. DISPUTED whether "Tune Break DMG"/total bonuses apply (WT, CH yes) |
| Rupture/Strain/Hack response          | base x kit % x (1+TBB%) x DEF x RES                                                                                                         | 17173 (震谐), PL, WT, CH                           | Agree on shape; crit only from specific kit effects (PL)                  |
| Tune Strain/interference gain         | stacks x TBB x 0.12% more damage                                                                                                            | CH; Kuro wiki [S]                                  | Weak second source                                                        |
| Tune Concord (new 4.0)                | ignores 100% of enemy DEF, RES still applies                                                                                                | official article quoted in WT issue 791; PL code   | Two implementations of one official line; no reading                      |
| Negative Status (Frazzle, Erosion...) | level constant (90: 3674) x stack % x DEF x RES x amplify; no ATK; DEF reduction applies, DEF ignore does not; crit only from specific kits | WT, PL (same constants)                            | Agree. CH also has ATK-scaling effects                                    |

## 2. Reference cases (none is from 4.0; none names the enemy)

In-game readings with complete factor inputs:

- A. Tune Break **62,689**: 10027 x 16 x 0.8 (RES) x 0.4884 (DEF) x 1 (TBB 0). Char 90. 17173, 2026-03-16, 3.x. Enemy level not printed (0.4884 implies 100 [I]).
- B. Tune response **124,349**: 10027 x 18.8075 x 0.9 x 190/(190+199) x 1.5 (TBB 50). Char 90, enemy 100. Same URL. Best single case.
- C. Calcharo basic 1, **134**: 0.2942 x 930 ATK x 1.12 bonus x 0.4857142857 DEF x 0.9 RES; char 70. WT tests/calculator/calculator.test.ts, late 2024, about 1.x [I].
  Readings that are unusable or incomplete:
- WT packages/formulas damage.ts comment: 707 x 0.2678 x 1.1 x 0.5136986 x 0.9 "=> 97 same as in-game". Product is 96.29 [I]. Do not use.
- 17173: 37,199 (level 80) and 20,168 (level 70, 1289x4+15462); inputs incomplete. 86,198 is a sum of three hits.
- https://nfekted.github.io/wutheringCalculator/#/accuracy (2026-12-26): screenshots 1956, 3227, 4466, 5743, 1865. NO stats shown.
  Worked calculations (arithmetic by the author, not observed):
- CH README: floor(2438.999 x 0.4865 x 1.964 x 0.5107526882 x 0.9 x 2.588) = 2772. Char 90, enemy 83, RES 10%, crit.
- WT README: 2000 ATK x 1.00 x 1.3 x 0.5013 x 0.9 = 1173.1. Char 90, enemy 90.
  Rounding note [I]: A multiplies to 62688.1 (base 10027) or 62688.6 (716.22 x 14 = 10027.08); floor gives 62688, the game showed 62689.
  B floors to the observed number only with 10027.08. So the rounding rule is not settled: a check should allow +/-1.
  NOT a reference: WT cypress/e2e/calculator/data-validation/* are the app's own output (regression snapshots).

## 3. Outside engines

| Engine                                                                                                                                                                        | Licence                                  | Last push  | 4.0                                     | Script?                                                                            |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ---------- | --------------------------------------- | ---------------------------------------------------------------------------------- |
| @wutheringtools/formulas 0.4.0 https://npm.io/package/@wutheringtools/formulas                                                                                                | GPL-3.0-or-later                         | 2026-12-26 | Yes (base DEF, Concord via defIgnore=1) | Yes: npm, zero deps, pure functions. No character data                             |
| Phrololab (PL)                                                                                                                                                                | PolyForm Shield 1.0.0 (source-available) | 2026-12-31 | Yes (Concord, Anna)                     | TypeScript, Node build; formula tied to its own types; has full kits and rotations |
| CH                                                                                                                                                                            | none stated (do not copy)                | 2026-12-29 | Yes (Anna, Lucielle)                    | Browser JS; needs harness                                                          |
| https://github.com/ahmdilhaam/wuwa-tools                                                                                                                                      | MIT                                      | 2026-12-24 | not checked                             | Yes: src/lib/calc/damage.ts, pure TS; no Tune seen in part read                    |
| https://github.com/nfekted/wutheringCalculator                                                                                                                                | none stated                              | 2026-12-27 | not checked                             | No use: fixed enemy 0.49/0.33 and variance band                                    |
| YX                                                                                                                                                                            | MIT                                      | 2026-09-08 | No (3.5)                                | Possibly                                                                           |
| Best oracle [I]: WT formulas as a dev-only test dependency, cross-checked by PL. This repo is MIT [R LICENSE], so keep GPL code out of the shipped bundle (not legal advice). |
| WT and PL can be wrong together (both lean on the same datamine), so agreement does not replace case A to C or new readings.                                                  |

## 4. Machine-readable data

| Source                                                                                                                             | What                                                                                             | Licence                                              | Freshness                               |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | --------------------------------------- |
| https://github.com/Arikatsu/WutheringWaves_Data (branch 4.0)                                                                       | raw datamine: damage, skilllevel, weaponconf, phantomfetter (set effects), monsterpropertygrowth | none                                                 | 2026-12-22, game 4.0.0                  |
| https://api-v2.encore.moe/api/en/character (answered 200)                                                                          | characters; per-hit multipliers in /character/<id> per PL docs                                   | none; https://encore.moe/terms says nothing on reuse | live                                    |
| https://github.com/Dimbreath/WutheringData                                                                                         | older datamine                                                                                   | none                                                 | stale, 2026-03-13                       |
| static.nanoka.cc/ww/<ver>/ (PL docs)                                                                                               | per-character JSON                                                                               | none found                                           | my one guessed URL gave 404; unverified |
| api.hakush.in                                                                                                                      | -                                                                                                | -                                                    | did not resolve                         |
| Set effects and weapon passives are prose plus parameters: someone still has to encode them [I].                                   |
| Terms: the repo's docs/scope/Next_Upgrade_Product_Scope.md says Kuro terms 3(4) bar downloading or copying content without consent |
| (https://wutheringwaves.kurogames.com/p/language_en/terms_of_service.html; the page came back empty to me, so not re-verified).    |
| So datamined files are a real concern: prefer hand-entering the few numbers needed, with a source link each [I].                   |

## 5. How a player records a good reading [I]

1. Put ONE character in the team (no teammate buffs). No food, no Echo skill, no Tower or event buffs.
2. Hit one ordinary open-world enemy whose element is not yours. Note its name and level. Skip enemies with a "3" defence icon by the HP bar.
3. Screenshot: stats page (ATK or HP or DEF, Crit DMG, element and skill DMG bonus, Tune Break Boost), skill level, weapon and rank, Sequence, Echoes and set.
4. Record video. Use the FIRST basic-attack hit, before any passive builds up. Collect 5 hits: the smaller number (no crit) and the bigger one (crit).
5. All non-crit numbers should be identical. If not, a buff was running: redo. Crit / non-crit should equal Crit DMG.
6. Cleanest first test: no Echoes and a weapon with a plain passive. Then add one thing at a time.
7. Optional: one Tune Break number on a 4-cost boss, plus boss name and level.

## 6. Unknown

- No 4.0 in-game reading of any kind was found; none for Tune Concord or a base-1600 enemy.
- DEF ignore vs reduction stacking; RES 80%+; negative base RES; exact rounding and where stats are floored.
- Per-enemy damage reduction and "takes X% more" lines, and whether stacks add.
- Which bonuses reach Tune Break. Level 1 enemy DEF tier. Whether one enemy's DEF tier differs by game mode.
- Whether multipliers in third-party data match 4.0 kits (WT has open accuracy fixes, e.g. issue 862, 2026-12-30, title only [R]).
- Chinese video/NGA test threads were not searched in depth; more readings may exist there.
