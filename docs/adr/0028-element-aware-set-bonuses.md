# 0028. A set's elemental DMG bonus counts only for that element

- Status: Accepted
- Date: 2026-12-31
- Amends: [0011](0011-elemental-dmg-as-single-fungible-stat.md)

## Context

[0014](0014-element-aware-goblet-scoring.md) stopped off-element goblets from counting, but set
bonuses still did. Crimson Witch's +15% Pyro DMG raised the score of a Hydro character, though it
does nothing for them in game.

## Decision

- `scripts/build-dataset.ts` records the element of a 2-piece DMG bonus as `twoPieceElement`.
- A curated 4-piece bonus limited to one element carries `sheetElement` in
  `src/damage/setBonuses.ts`.
- `src/optimizer/context.ts` drops a bonus whose element is not the character's. The search still
  sees only stat vectors.

Tests read both elements from the genshin-db set text ([0027](0027-damage-numbers-need-outside-evidence.md)).

## Consequences

- An off-element set can still win on its sub-stats, but no longer on its bonus.
- Other parts of the set still count. Husk of Opulent Dreams keeps its DEF for a non-Geo character.
- Physical hits never read `elemental_dmg`, so they are unaffected.
