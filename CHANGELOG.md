# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[semver](https://semver.org/).

## [Unreleased]

Changes on `main` since the `v1.0.0` tag (#71–#119).

### Features

- "What's Missing" for endgame teams. The Genshin plan now builds every member: one who can't meet the guide gets the closest build, and the list names the Energy Recharge, main stat, set or weapon that falls short. It uses the guide's first-pick weapon when you own one nobody wears, which needs a fresh GOOD import. In WuWa and HSR a listed weapon that isn't the best shows "Works, not the best" instead of "Done", and WuWa mode plans list what each character lacks ([ADR-0019](docs/adr/0019-plan-output.md)).
- Wuthering Waves tab: pick a team, answer a short form, and get the one thing to do next, with the reason and links to the guides. It covers the 12 teams in Prydwen's top two groups for Tower of Adversity and Whimpering Wastes, and opens first. Where a slot has more than one option, you can swap. Once a team passes every check, your crit stats show which substat, main stat or weapon helps most. ([ADR-0029](docs/adr/0029-each-game-is-its-own-module.md)).
- Wuthering Waves mode plans: pick Whimpering Wastes or Endstate Matrix and get a team for each fight from the characters you own, what to equip, what the rewards need, and who still needs building.
- Wuthering Waves: nine more teammates, so a slot has more people who can fill it: Mortefi, Lupa, Sanhua, Buling, Verina, Lily, Cantarella, Roccia and Rebecca. Lucilla can now join Sigrika.
- Wuthering Waves: all 34 teams on Prydwen's team tier list, up from 12, with 23 more characters: Augusta, Cartethyia, Rover (Aero), Galbrena, Lucy, Carlotta, Zhezhi, Jinhsi, Brant, Changli, Jiyan, Phoebe, Rover (Spectro), Zani, Camellya, Encore, Yinlin, Lingyang, Xiangli Yao, Calcharo, Chixia, Rover (Havoc), Danjin. Iuno and Phoebe get a build for each of their roles. Mode plans still use the top 12 teams.
- Honkai: Star Rail tab: the same idea for the 25 most used teams in Memory of Chaos, Pure Fiction, Apocalyptic Shadow and Anomaly Arbitration, with light cones, relics, ornaments and Speed from two guides for each character. It also says which relic stats to look for with the light cone you have, and which light cones would do better.
- Honkai: Star Rail: Ellen and Astra Yao, with three teams. Mode plans send Ellen where the guide does.
- Honkai: Star Rail: 13 more characters the mode guides name, with 13 teams: Imbibitor Lunae, Phainon, Mydei, Cerydra, Luocha, Aventurine Waveflair, Trailblazer (Remembrance), Asta, Jiaoqiu, Gallagher, Natasha, Yukong and Hanya.
- Honkai: Star Rail: eight more characters, with nine teams: The Herta, Anaxa, Aglaea, Cipher, Robin, Aventurine, Feixiao and Topaz & Numby. Mode plans can now use teams led by The Herta, Anaxa, Aglaea or Feixiao.
- Honkai: Star Rail: 12 more characters, with 18 teams: Jade, Jing Yuan, Boothill, Rappa, Dr. Ratio, Herta, Seele, Silver Wolf, Fu Xuan, Argenti, March 7th (The Hunt), Moze. Six of them can lead a team in mode plans, and so can Ashveil.
- Honkai: Star Rail: 19 more characters, with 20 teams: Bronya, Lynx, Bailu, Gepard, March 7th (Preservation), Trailblazer (Preservation), Arlan, Trailblazer (Destruction), Clara, Dan Heng, Yanqing, Hook, Guinaifen, Luka, Sampo, Misha, Qingque, Sushang, Xueyi. Mode plans can now use teams led by ten of them, Kafka or Rin Tohsaka, and no longer count March 7th's two Paths as two characters.
- Honkai: Star Rail mode plans: pick one of the four endgame modes and get a team for each fight from the characters you own, with the boss, its weaknesses, why that team, and what each character still lacks.
- Plan now grades the currently-equipped build alongside the optimizer's best, so a
  player can see how much headroom their existing loadout has left (#89).

### Fixed

- WuWa no longer tells you to buy Celestial Spiral from the battle pass, which doesn't sell it. Solar Flame, which it does sell, is now suggested.
- HSR relic advice no longer shows damage percentages or suggests a crit body piece from them. Compared with a team simulation, the estimate failed for all ten builds tried and often named the wrong small stat, because teammates raise crit during a fight. Advice now follows the guide's stat targets in order.
- WuWa estimates are compared with a team simulation on every test run, and show a percentage only where the two agree. Crit bonuses for Luuk Herssen and Lynae that came from one unreliable site are gone; Luuk's best substat was wrong because of it.
- A set's elemental DMG bonus no longer counts for a character of another element, so Crimson Witch stops boosting Hydro characters ([ADR-0028](docs/adr/0028-element-aware-set-bonuses.md)).
- Damage numbers checked against outside sources, which changes some recommended builds. Every character now has the base 5% CRIT Rate and 50% CRIT DMG (102 were missing CRIT Rate, 99 CRIT DMG). Thirteen talent hits across Yelan, Xiao, Wanderer, Clorinde, Keqing, Tartaglia and Wriothesley had the wrong multiplier or attack type. Desert Pavilion Chronicle's Charged Attack bonus was doubled. 4★ artifact main stats were too low (saved gear is corrected when the app loads), Adventurer's 2-piece gave 1 HP instead of 1,000, and 1★/2★ weapons added nothing at levels 80 and 90. `npm run damage:check` now runs in CI ([ADR-0027](docs/adr/0027-damage-numbers-need-outside-evidence.md)).
- Results and Optimise ordering: the best build is the first thing under "Results" (it was below the gap card and two caption paragraphs), followed by the search proof, the gap card and the runners-up. The Optimise button now sits directly under the Maximise and Energy Recharge fields, with the meta recipe and teammates folded under it. Plan rows with no build say why on the row. `text-2xs` is 12px (was 11.2px), so no text on the page is under 12px.
- Two-pane layout and navigation: from `lg` the page is two panes (Load, the sample shortcut and Optimise in a sticky left column; Results, Roster, Teams and Plan on the right), so a fresh desktop load is 1.7 screens instead of 2.5 and a sample run 3.0 instead of 4.8. On phones Teams and Plan fold behind their headings. The step nav scrolls to keep the active chip in view, hides the locked chips on phones and explains them on tap elsewhere, and marks the last section scrolled past rather than the first one still on screen. The jump to Results waits for the page to stop growing (the demo hero now holds its height while it solves, so desktop layout shift is 0 instead of 0.068) and lands with the heading visible.
- Phone and reflow quick wins: form fields are 16px below `sm` so iOS Safari no longer zooms on focus; the Optimise panel and roster "Source" links have a 24px hit area (44px on touch); Plan rows wrap instead of collapsing names to "Y…"; runner-up build cards wrap artifact names instead of truncating them; and nothing scrolls sideways at 320px (Inventory header, Teams cards).
- `/api/explain` returned a 500 (`FUNCTION_INVOCATION_FAILED`) on every request in production: its relative imports had no `.js` extension, which Node ESM cannot resolve. Imports reachable from `api/` now carry `.js`, `tsconfig.api.json` uses `NodeNext` so typecheck rejects a regression, and `npm run api:check` loads the compiled handler under Node in CI.
- Inline field errors, the infeasible-search notice, and plan-build failure/progress
  messages are announced through persistent screen-reader live regions instead of
  freshly-mounted `role="alert"` nodes, which many browser/AT combinations skip (#127).
- Shared `warning` tone (contrast-measured amber), success callout on the gap report's
  "all met" message, a `.btn-danger` recipe for Clear Inventory, a shared chevron glyph,
  an external-link glyph on source links, a "no curated recipe" fallback in gap analysis,
  and a "Shortcut" chip on the sample-gear heading (#126).
- Focus now returns to the triggering row button after the roster drawer closes (#108).
- Teammate blurb in the optimizer is derived from the curated comp database instead of a
  second, drifted table; 751-line `teammates.ts` deleted (#109).
- Emoji and bare Unicode glyphs replaced with inline SVG marks matching the icon system (#107).
- Landing section numbers folded into headings instead of a side-by-side badge (#110).
- UI/UX audit fixes: accessibility, error recovery, and clarity issues found in a
  validated pass over the app (#84).
- Vite dev server port pinned to avoid collisions with sibling repos (#88).

### Changed

- Branding: the existing gold crosshair is now the small mark beside the "RPG Build Optimizer" name in the header, and the site has Open Graph and Twitter tags with a generated 1200x630 card (`public/og.png`, source `docs/brand/og-card.html`), an apple-touch-icon, PNG icons and a `site.webmanifest`. No new art: palette and type are the app's own.
- First screen: the hero now leads with the name, the claim and two actions ("Load your gear", "Try a sample"); the fixed 219.4 demo is a smaller caption beneath them. Wording unchanged.
- Audit P3 batches: placeholder contrast raised to AA, `aria-invalid`/`aria-describedby` on
  form inputs, list markers via CSS (#118); `Intl.NumberFormat` for stat labels, placeholder
  copy convention, easing policy documented (#116); run-lifecycle logic extracted to a
  `useOptimizeRun` hook, worker and rate-limit tests hardened, landing module split (#119);
  patch/minor dependency bumps and `npm audit` fixes (#117).
- 2026-09 repo audit: eight reports under `docs/research/audit-2026-09/`, mechanical
  a11y/docs fixes, `ROADMAP.md`, testing runbook, CONTEXT glossary (#105).
- Single-member game registry removed per ADR-0012 precedent (#106).
- Roster build score calls the optimizer's objective directly; locking test added (#111).
- Coverage thresholds enforced in CI (94/87/95/95) after filling branch gaps; 37 new tests
  across curated data, share links, damage formula, worker, and an e2e golden path (#112, #113, #114).
- Repo presentation: package metadata, demo GIF, and README engineering highlights (#86).
- Coverage badge now shown in the README (#79).
- `reviews/` working files dropped from the repo (#85).

### Infrastructure

- CI bumped from Node 20 to Node 22, required by the `jsdom` 30 upgrade (#87).
- `actions/setup-node` bumped from v6 to v7 (#71).
- Dependency bumps: `jsdom` 29.1.1 → 30.0.1 (#54), `@vercel/node` 5.10.1 → 10.0.0 (#83),
  `@vitejs/plugin-react` 5.2.0 → 6.1.0 (#74), `@types/node` 22.20.1 → 26.2.0 (#73), plus
  two Dependabot minor-and-patch groups (#80, #81).

## [1.0.0] — 2026-08-29

First tagged release. Summarises the shipped feature set plus the repo-quality work that
accompanied the tag.

### Features

- Artifact build optimiser for Genshin Impact: exhaustive-with-pruning search over a character's
  artifact pool, scoring builds against damage profiles and set bonuses.
- Team and roster views, character detail, plan view, and build explanation.
- GOOD-format import for bringing an existing account's artifacts in.
- Shareable build links.
- Generated dataset built from `genshin-db`, kept in sync by a CI gate.

### Changed

- Main bundle code-split: non-first-paint panels load lazily via `React.lazy` + `Suspense`.
- Landing/hero components extracted out of `App.tsx` into their own module.
- Generated dataset no longer duplicated across the main and optimizer-worker bundles.

### Added (project infrastructure)

- Bundle-size drift gate in CI (`npm run size:check`) against a checked-in gzip baseline.
- Test coverage runs in CI, with a coverage badge published to the `badges` branch.
- Report-only Lighthouse workflow against production, on main pushes and weekly.
- Non-goals section in the README and a branch-protection note in CONTRIBUTING.
