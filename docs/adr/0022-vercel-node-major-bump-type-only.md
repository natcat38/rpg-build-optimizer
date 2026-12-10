# 0022. Take `@vercel/node` major bumps on CI alone, because it is a type-only import

- Status: Accepted
- Date: 2026-11-02

## Context

Dependabot #134 proposed `@vercel/node` 12.0.3 to 24.0.3, and after a rebase it became
29.0.0. That is several major versions at once. It was the only major bump open in the
repo during the 2026-11-02 open-items sweep. The minor/patch group (#142, 17 updates)
merged the same day.

The package is a devDependency, and the code uses it in two places only, both type
imports: `import type { VercelRequest, VercelResponse } from '@vercel/node'` in
`api/explain.ts` and `api/explain.test.ts`. The function runtime comes from Vercel's own
platform, not from this package's version.

## Decision

Merge #134 once CI passes on the rebased branch. Here that means typecheck plus unit tests
(`verify`), the OKF `validate` job, and a successful Vercel preview deploy. No manual check
on top.

Future `@vercel/node` majors follow the same rule while the import stays type-only.

## Consequences

- If `api/` ever imports a runtime value from `@vercel/node` (not just types), this rule
  stops holding. Majors would then need a manual check of the `/api/explain` route on a
  preview deploy.
- #134 merged on 2026-11-02 with all five checks green.
- 2026-12-04: `package.json` overrides `tar` to `^8.0.0` (top level: npm 10 and
  11 disagree on the nested form).
  `@mapbox/node-pre-gyp` asks for `tar@^7.4.0`, and every open Dependabot alert
  (9, 8 high) was in `tar` 7.x, fixed only in 8.0.0. The type-only import never
  runs that code. Drop the override once `@mapbox/node-pre-gyp` allows `tar` 8.
- 2026-12-10: `npm run api:check` fails if the compiled `api/` code imports
  `@vercel/node` at runtime.
