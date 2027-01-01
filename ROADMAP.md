# Roadmap — RPG Build Optimizer

**Current stage: Build**
**Next up:** the owner tries the WuWa tab with their real account and ticks the [Mobalytics check](docs/research/wuwa-guide-check.md). Then Slice 6 (the rest of the teams) in the [WuWa tech scope](docs/scope/Next_Upgrade_Tech_Scope.md). HSR gets its own session and tech scope.

Lifecycle: Define → Plan → Build → Verify → Review → Ship.
Agents: read this file at session start, state the current stage and next unchecked item before any other work, and update this file (checkboxes + Current stage + Next up) before ending. Product and design decisions belong to the user — elicit them with questions, never decide for them.

v1.0.0 completed one full cycle (see `CHANGELOG.md`). The boxes below are for the next feature.

## Stages

- [x] 1 · Define — Next Upgrade (WuWa, HSR, Genshin): scope approved 2026-12-31
      Exit: user has signed off the product scope. Skills: superpowers:brainstorming, grill-with-docs, feature-scope-docs.
- [x] 2 · Plan — [WuWa tech scope](docs/scope/Next_Upgrade_Tech_Scope.md) approved 2027-01-01
      Exit: numbered vertical slices exist and the user approves. Skills: superpowers:writing-plans, to-issues, hallmark (design direction).
- [ ] 3 · Build — WuWa slices 1 to 8: 1 to 5 done on the branch, then the owner tries it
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
