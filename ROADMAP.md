# Roadmap — RPG Build Optimizer

**Current stage: Build**
**Next up:** Slice 8 (patch runbook; the mode plans part is written, and Whimpering Wastes needs new data after 2027-01-18), and Slice 5c (which single echo to replace) once we have a build card image, in the [WuWa tech scope](docs/scope/Next_Upgrade_Tech_Scope.md). Every tab now shows what an endgame team lacks (2027-01-02); the HSR tab also plans a team for each fight of all four modes (Pure Fiction needs new data after 2027-01-11, Memory of Chaos after 2027-01-25, Anomaly Arbitration after 2027-02-01, Apocalyptic Shadow after 2027-02-08). The HSR tab is built: 41 teams and 50 characters across all four endgame modes, plus relic advice for the light cone worn. Relic advice follows the guide's targets and shows no damage percentage, because our estimate [failed against a simulation](docs/research/hsr-guide-check.md#compared-with-a-simulation). The owner checks that the advice makes sense on their account (see the [HSR tech scope](docs/scope/HSR_Tech_Scope.md)).

Lifecycle: Define → Plan → Build → Verify → Review → Ship.
Agents: read this file at session start, state the current stage and next unchecked item before any other work, and update this file (checkboxes + Current stage + Next up) before ending. Product and design decisions belong to the user — elicit them with questions, never decide for them.

v1.0.0 completed one full cycle (see `CHANGELOG.md`). The boxes below are for the next feature.

## Stages

- [x] 1 · Define — Next Upgrade (WuWa, HSR, Genshin): scope approved 2026-12-31
      Exit: user has signed off the product scope. Skills: superpowers:brainstorming, grill-with-docs, feature-scope-docs.
- [x] 2 · Plan — [WuWa tech scope](docs/scope/Next_Upgrade_Tech_Scope.md) approved 2027-01-01
      Exit: numbered vertical slices exist and the user approves. Skills: superpowers:writing-plans, to-issues, hallmark (design direction).
- [ ] 3 · Build — WuWa slices 1 to 8: 1 to 5b, 6 and 7 merged (#181), 5d built. HSR slices 1 to 9 and the mode plans built
  - [ ] WuWa Tower of Adversity plan: the third WuWa mode, still missing. Its rotation ends 2027-01-04, so build it from Game8's next one
  - [x] HSR Ellen and Astra Yao
  - [x] HSR characters the mode guides name: Imbibitor Lunae, Phainon, Mydei, Cerydra, Luocha, Aventurine Waveflair, Trailblazer (Remembrance), Asta, Jiaoqiu, Gallagher, Natasha, Yukong, Hanya
  - [ ] HSR Tingyun and Pela: no second guide we may use yet (Icy Veins has none)
  - [x] HSR leads and partners for more teams: The Herta, Anaxa, Aglaea, Cipher, Robin, Aventurine, Feixiao, Topaz & Numby
  - [x] HSR damage dealers and partners: Jade, Jing Yuan, Boothill, Rappa, Dr. Ratio, Herta, Seele, Silver Wolf, Fu Xuan, Argenti, March 7th (The Hunt), Moze
  - [x] The last HSR characters with two guides: Bronya, Lynx, Bailu, Gepard, March 7th (Preservation), Trailblazer (Preservation), Arlan, Trailblazer (Destruction), Clara, Dan Heng, Yanqing, Hook, Guinaifen, Luka, Sampo, Misha, Qingque, Sushang, Xueyi
  - [ ] HSR Jingliu, Blade, Yunli, Serval and Himeko: Icy Veins has no build guide for them, so no second guide yet
  - [x] WuWa second choices: Mortefi, Lupa, Sanhua, Buling, Verina, Lily, Cantarella, Roccia, Rebecca
  - [x] WuWa, the rest of Prydwen's team tier list: Augusta, Cartethyia, Rover (Aero), Galbrena, Lucy, Carlotta, Zhezhi, Jinhsi, Brant, Changli, Jiyan, Phoebe, Rover (Spectro), Zani, Camellya, Encore, Yinlin, Lingyang, Xiangli Yao, Calcharo, Chixia, Rover (Havoc), Danjin. Read one page at a time in Chrome, build facts only, with credit (owner's decision, 2027-01-02)
  - [ ] WuWa mode plans for the 22 teams below the top two groups: Game8's list does not say what they should equip
  - [ ] WuWa characters who are in no team on that list: no team, so no build yet
  - [ ] Genshin: Imaginarium Theater and Stygian Onslaught plans, and new characters, after the owner's fresh export (separate session)
        Exit: all slices to the cut line done, CI green. Skills: tdd, ponytail.
- [ ] 4 · Verify — the real thing works end to end
      Exit: no known broken flows. Skills: run, webapp-testing, diagnose.
- [ ] 5 · Review — findings addressed or waived
      Exit: findings addressed or explicitly waived. Skills: code-review, simplify, web-design-guidelines.
- [ ] 6 · Ship — `/repo-review` comes back clean
      Exit: /repo-review comes back clean. Skills: repo-review.

## House rules

- Docs before code; scope doc changes are cheaper than code changes.
- Enforcement lives in the backend; the UI mirrors it.
- One well-finished project beats three tutorial follow-alongs.
- If a stage feels like ceremony for a tiny project, shrink the doc to a few sentences — but never skip the stage.
