# Roadmap — RPG Build Optimizer

**Current stage: Define**
**Next up:** pick the next feature to Define. (2026-12-04 dependency sweep: #161, #147, #149, #148 merged; #146 Tailwind 4 closed as a separate manual migration (TD-3); `tar` override (#164) and `cross-spawn` bump (#165) cleared all Dependabot alerts; ADR-0022 notes the override; no stage change.) (2026-11-18: prompt-audit finding #9 closed — AI explain moved to `claude-haiku-5-5` with an `EXPLAIN_MODEL` override, a `stop_reason` check and a weekly newer-Haiku issue workflow, ADR-0026; no stage change.) (2026-11-09: public-repo audit findings closed, record in `docs/research/public-repo-audit-2026-10.md`; ADR-0025 supersedes ADR-0001; no stage change.) (2026-10-23: UX polish batches "Phone and reflow quick wins" — RPG-UX-7, 8, 10, 11, 12 — "Two-pane layout and navigation" — RPG-UX-1, 3, 5, 6, 9, 16 — and "Results order, hero and branding" — RPG-UX-2, 4, 13, 14, 15, 17 — shipped between features; no stage change.) All audit issues #90–#104 are merged. (2026-11-09: #100 done per owner decision D4 — accent and element hues authored as OKLCH on four shared lightness rungs, max drift deltaE 1.25, every text pair still at or above 4.5:1; ADR-0023. No stage change.) (2026-11-09 owner decisions: Plan summary rows that show "no build" now point to What to Farm; brand assets re-rendered with the new accent `#f5ba51`, ADR-0023 update. No stage change.) (2026-11-09: GitHub Actions now owns Vercel deploys — `deploy` job in ci.yml, Vercel git integration off, ADR-0024; fixes 14 silent failed `badges` previews. No stage change.) (2026-11-02 open-items sweep: dependabot #142 and #134 merged; #134's `@vercel/node` major recorded in ADR-0022; no stage change.)

Lifecycle: Define → Plan → Build → Verify → Review → Ship.
Agents: read this file at session start, state the current stage and next unchecked item before any other work, and update this file (checkboxes + Current stage + Next up) before ending. Product and design decisions belong to the user — elicit them with questions, never decide for them.

## History

- **v1.0.0** (2026-08-29) — first tagged release: artifact build optimiser, roster/team/plan views, GOOD import, shareable links, generated dataset pipeline. Full cycle (Define → Ship) completed; see `CHANGELOG.md`.
- **2026-09 repo audit** — mature-repo hygiene pass (this branch, `chore/repo-audit-2026-09`); findings captured under `docs/research/audit-2026-09/` and triaged into issues #90–#104 (see `docs/research/audit-2026-09/issues.md`); P1/P2 items shipped in PRs #105–#114 on 2026-09-06.

## 1 · Define — why this exists (before any code)

- [x] Problem, audience, and scope captured in `README.md` and `docs/adr/0001-client-side-only-architecture.md` (v1.0.0).
- [ ] <!-- TODO: owner decision --> Next feature to Define is not yet chosen.

Exit: user has signed off the product scope. Skills: superpowers:brainstorming, grill-with-docs, feature-scope-docs.

## 2 · Plan — how it gets built

- [x] Stack, data model, and ADR trail established (20 ADRs in `docs/adr/`, v1.0.0).
- [ ] Tech scope for the next feature — pending Define.

Exit: numbered vertical slices exist and the user approves. Skills: superpowers:writing-plans, to-issues, hallmark (design direction).

## 3 · Build — the only stage where feature code happens

- [x] Day-1 hygiene, CI, and vertical-slice delivery in place (v1.0.0 through #89).
- [ ] Next feature's slices — pending Plan.

Exit: all slices to the cut line done, CI green. Skills: tdd, ponytail.

## 4 · Verify — does the real thing work

- [x] v1.0.0 and subsequent PRs (#71–#89) verified end-to-end before merge.
- [ ] Next feature verification — pending Build.

Exit: no known broken flows. Skills: run, webapp-testing, diagnose.

## 5 · Review — quality gate before polish

- [x] Prior review passes recorded in `CHANGELOG.md` (e.g. UI/UX audit fixes, #84).
- [x] 2026-09 repo audit run; findings in `docs/research/audit-2026-09/` triaged into issues #90–#104 (mapping in `docs/research/audit-2026-09/issues.md`).
- [x] Audit P1/P2 issues (#90–#99) addressed and merged.
- [x] P3 batches #101–#104 triaged and merged (PRs #116–#119).
- [x] 2026-09-08 design-critique + a11y review of all pages (reports in `docs/research/`); fixes merged in PRs #126–#127.
- [ ] Owner decision on #100 (OKLCH palette).

Exit: findings addressed or explicitly waived. Skills: code-review, simplify, web-design-guidelines.

## 6 · Ship — recruiter-ready

- [x] v1.0.0 tagged, live demo deployed, README/CHANGELOG/ADRs in place.
- [ ] Re-run after the next feature cycle ships.

Exit: /repo-review comes back clean. Skills: repo-review.

## House rules

- Docs before code; scope doc changes are cheaper than code changes.
- Enforcement lives in the backend; the UI mirrors it.
- One well-finished project beats three tutorial follow-alongs.
- If a stage feels like ceremony for a tiny project, shrink the doc to a few sentences — but never skip the stage.
