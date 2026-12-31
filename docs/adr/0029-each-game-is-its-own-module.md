# 0029. Each game is its own module behind a tab

- Status: Accepted
- Date: 2027-01-01
- Amends: [0012](0012-collapse-gameadapter-seam-to-concrete-adapter.md)

## Context

The app is adding Wuthering Waves and Honkai: Star Rail beside Genshin
([product scope](../scope/Next_Upgrade_Product_Scope.md)).
[0012](0012-collapse-gameadapter-seam-to-concrete-adapter.md) removed the `GameAdapter`
interface and said a second game would mean bringing an abstraction back.

Now that the second game is specified, the two share almost no logic. Genshin searches an
inventory for the best build. WuWa ranks one next step from two published guides and a short
form, with no inventory and no optimiser.

## Decision

- `GameShell` shows a tab per game and mounts that game's own screen.
- Each game owns its data, rules and screen in its own directory. WuWa will live in `src/wuwa/`.
- Games share `src/components/ui`, `safeStorage` and the shell. They do not import from each
  other.
- No `GameAdapter` interface returns.

## Alternatives considered

- **A shared interface for all games.** It would have two implementations with nothing in
  common to call.
- **A separate app per game.** Nothing to share or switch between, and three deploys.

## Consequences

- WuWa and HSR may repeat some code, since both rank steps from guides. Extract it when HSR is
  built and the repetition is real.
- A share link (`?b=`) is always a Genshin build, so it opens the Genshin tab.
- Genshin stays mounted while hidden, so a finished run survives a tab switch.
