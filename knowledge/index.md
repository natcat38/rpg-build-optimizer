# RPG Build Optimizer — Knowledge

A static web app that, given the artifacts a player owns, finds the best
5-piece build for a character under chosen constraints, and (v1.1) tells them what
to farm to reach a meta target. Runs in the browser, no accounts, self-contained
share links; one optional serverless function (AI explain, off on the public demo).

This bundle is the agent- and reviewer-readable knowledge map. The canonical
glossary is [`CONTEXT.md`](../CONTEXT.md); decisions live in [`docs/adr/`](../docs/adr/).

## Domain

- [Artifact](/domain/artifact.md) — a gear piece with a main stat and up to four sub-stats.
- [Build](/domain/build.md) — exactly one artifact per slot, scored by an objective.
- [Constraint](/domain/constraint.md) — a hard requirement a build must satisfy.
- [Objective](/domain/objective.md) — the single stat the optimiser maximises.

## Components

- [Optimiser](/components/optimiser.md) — exact branch-and-bound top-K search.
- [GameAdapter](/components/game-adapter.md) — the concrete `genshinAdapter` owning game data and baselines.
- [Share link](/components/share-link.md) — the self-contained build snapshot in a URL.

## Data

- [Reference data](/data/reference-data.md) — the frozen game rulebook + inventory import.

## Decisions

The full decision record is in [`docs/adr/`](../docs/adr/):

- [ADR-0001 — client-side-only architecture](../docs/adr/0001-client-side-only-architecture.md) _(superseded by [ADR-0025 — static app plus one optional serverless function](../docs/adr/0025-static-app-plus-one-serverless-function.md))_
- [ADR-0002 — frozen bundled reference dataset](../docs/adr/0002-frozen-bundled-reference-dataset.md)
- [ADR-0003 — stat-only model, no damage engine](../docs/adr/0003-stat-only-model-no-damage-engine.md) _(superseded by ADR-0016, amended by ADR-0020)_
- [ADR-0004 — exact branch-and-bound optimisation](../docs/adr/0004-exact-branch-and-bound-optimisation.md)
- [ADR-0005 — self-contained share links](../docs/adr/0005-self-contained-share-links.md)
- [ADR-0006 — inventory import and build-level model](../docs/adr/0006-inventory-import-and-build-level-model.md) _(amended by ADR-0015)_
- [ADR-0007 — gap analysis with frozen meta snapshot](../docs/adr/0007-gap-analysis-with-frozen-meta-snapshot.md)
- [ADR-0008 — GameAdapter seam for multi-game](../docs/adr/0008-gameadapter-seam-for-multi-game.md) _(superseded by ADR-0012)_
- [ADR-0009 — adapter owns universal game baselines](../docs/adr/0009-adapter-owns-universal-game-baselines.md)
- [ADR-0010 — serverless proxy for AI explain](../docs/adr/0010-serverless-proxy-for-ai-explain.md) _(amended by [ADR-0026 — Haiku 5.5 and an env override](../docs/adr/0026-explain-model-haiku-5-5-and-env-override.md))_
- [ADR-0011 — elemental DMG as single fungible stat](../docs/adr/0011-elemental-dmg-as-single-fungible-stat.md) _(amended by ADR-0014)_
- [ADR-0012 — collapse the GameAdapter seam to a concrete adapter](../docs/adr/0012-collapse-gameadapter-seam-to-concrete-adapter.md) _(amended by [ADR-0029](../docs/adr/0029-each-game-is-its-own-module.md))_
- [ADR-0013 — per-IP rate limiting on the AI explain proxy](../docs/adr/0013-rate-limit-ai-proxy.md)
- [ADR-0014 — element-aware goblet scoring](../docs/adr/0014-element-aware-goblet-scoring.md) _(sets: [ADR-0028](../docs/adr/0028-element-aware-set-bonuses.md))_
- [ADR-0015 — GOOD roster import](../docs/adr/0015-good-roster-import.md)
- [ADR-0016 — damage engine as an optimisation objective](../docs/adr/0016-damage-engine-objective.md) _(supersedes ADR-0003; numbers checked per [ADR-0027](../docs/adr/0027-damage-numbers-need-outside-evidence.md))_
- [ADR-0017 — curated comp-archetype database](../docs/adr/0017-curated-comp-database.md)
- [ADR-0018 — mode-aware team recommendation](../docs/adr/0018-mode-aware-team-recommendation.md)
- [ADR-0019 — the Plan page](../docs/adr/0019-plan-output.md)
- [ADR-0020 — 4-piece set bonuses at full uptime](../docs/adr/0020-four-piece-set-bonuses-at-full-uptime.md) _(amends ADR-0003)_
- [ADR-0021 — two-pane layout from `lg` and an actions-first hero](../docs/adr/0021-two-pane-layout-and-actions-first-hero.md)
- Vercel ops: [ADR-0022 — `@vercel/node` majors on CI alone](../docs/adr/0022-vercel-node-major-bump-type-only.md) · [ADR-0024 — GitHub Actions owns deploys](../docs/adr/0024-actions-owns-vercel-deploys.md)
- [ADR-0023 — palette authored as OKLCH triplets on shared lightness rungs](../docs/adr/0023-palette-as-oklch-triplets.md)

## v2 (shipped)

The v2 Endgame Planner made the optimiser an account-level planner: ADR-0016 through ADR-0019
above. Its terms are defined once in [`CONTEXT.md`](../CONTEXT.md), not duplicated here.
Team and meta data are hand-curated per patch — the refresh checklist is [`docs/runbooks/patch-refresh.md`](../docs/runbooks/patch-refresh.md).
