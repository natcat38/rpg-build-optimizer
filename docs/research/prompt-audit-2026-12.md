# Prompt audit — Claude Code configuration (2026-12-04)

## Assumptions

- **Scope:** only the Claude Code configuration that loads into sessions in
  this project. Project root: `C:/Users/natal/Documents/Coding/rpg-build-optimizer`.
  Audited: `CLAUDE.md`, `AGENTS.md` (project); `C:/Users/natal/Documents/CLAUDE.md`
  (ancestor); `~/.claude/CLAUDE.md`; `~/.claude/skills/{new-repo,protect-repo,repo-review,hallmark}/SKILL.md`.
  Plugin skills were scanned and reported on only, with no edits proposed.
- **Target model:** `claude-opus-5-5` (this session's model).
- **Not present:** nested `CLAUDE.md`/`AGENTS.md`, `CLAUDE.local.md`,
  `.claude/CLAUDE.md`, `.claude/{rules,skills,commands,agents,output-styles}`,
  `~/.claude/{AGENTS.md,rules,commands,agents,output-styles}`, a managed-policy
  `CLAUDE.md`, and `@` imports.
- **Skipped, unread:** 13 skills under `~/.claude/skills` that are symbolic
  links (diagnose, find-skills, grill-with-docs, handoff,
  improve-codebase-architecture, prototype, setup-matt-pocock-skills, tdd,
  to-issues, vercel-composition-patterns, vercel-react-best-practices,
  web-design-guidelines, write-a-skill). `hallmark` (558 lines) was checked
  with signal greps only.
- **Not checked:** absolute paths `C:/Users/natal/Documents/ABOUT-ME.md` and
  `C:/Users/natal/Documents/Coding/REPO-ROADMAP.md`. The claim at
  `~/.claude/CLAUDE.md:38` ("my global hook defaults omitted `model` to
  sonnet") is in settings, which are out of scope. The "auto-merge is
  disabled" claim at `CLAUDE.md:25` needs a network call.
- **No git history:** `.git/config` sets `extensions.worktreeconfig`, so the
  audit skipped `git blame`/`log`. Conflict direction could not be dated.
- **Also outside scope:** `memory/` and the auto-memory `MEMORY.md` (not in
  the requested file list).
- .env files, credential files, private keys, and a coding agent's settings and MCP files are outside this audit, so a prompt or model ID kept in one may not have been checked.

## Summary

The most important finding is a conflict in `~/.claude/CLAUDE.md`. Line 98
says to delete a stopped subagent's feature branch. Line 57 says never to
delete an unmerged branch without asking. A stopped agent's branch is
usually unmerged, so the two rules disagree on exactly that case. The
heavy-file rule (lines 66–74) is the next most important. It fires on any
file over 10k tokens, including source and skill reference files, and
"always prefer the summary" reads a stale summary once the original changes.
The project `CLAUDE.md` is accurate: every path resolves,
`format:check` is `prettier --check .`, and `.claude/worktrees/` is in
`.gitignore`.

Counts: Group 1 — 3 · Group 2 — 6 · Group 3 — not applicable (no tool
definitions in scope) · Group 4 — not applicable (no request-building code
in scope).

This audit did not run your code or prompts, so it has not measured what any change does on your project. Test each change before you rely on it.

## Findings

| #   | Location                                          | Evidence                                                                                                               | Pattern                          | Why obsolete                                                                                                                                                                                                       | Conf.  | Action                                                                                    |
| --- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ | ----------------------------------------------------------------------------------------- |
| 1   | `~/.claude/CLAUDE.md:98-99` vs `:57` (and `:132`) | "delete both its feature branch and its `worktree-agent-*` branch" vs "Never delete an unmerged branch without asking" | G2 contradiction                 | Same point, opposite rules. A stopped agent's branch is usually unmerged, and `:132`'s safe `git branch -d` would refuse it anyway. Current models tend to settle on the more cautious rule.                       | High   | `flag` — it is a prohibition. Decide: ask first, or only delete when merged. All projects |
| 2   | `~/.claude/CLAUDE.md:66-74`                       | "any file likely to exceed 10,000 tokens … always prefer reading the summary"                                          | G2 wrong degrees of freedom; 1a  | A literal reader applies it to source files, logs, and skill guides, which would have written a summary of this audit's own guide into the repo. "Always prefer" reads a stale summary after the original changes. | Medium | `rewrite` (H1). All projects                                                              |
| 3   | `~/.claude/CLAUDE.md:91-92`                       | "— it hung an agent for 6h."                                                                                           | G2 history narrative             | The rule stands on what it prescribes. The incident is archaeology. Keep the reason as a plain fact.                                                                                                               | Medium | `rewrite` (H2). All projects                                                              |
| 4   | `CLAUDE.md:23`                                    | "## Merging and CI (learned 2026-09-06)"                                                                               | G2 time-sensitive / history      | The date adds nothing to the rule and reads as "may be stale".                                                                                                                                                     | Medium | `rewrite` (H3)                                                                            |
| 5   | `~/.claude/CLAUDE.md:9`, `:26`, `:62`             | "BEFORE doing anything else", "STOP — do not blindly retry", "BEFORE relaunching anything"                             | 1a Boosters                      | Each line already carries its reason. Caps on top cause over-application on current models. `:20` "Do NOT publish Artifacts" is kept: it counters an MCP server instruction that tells Claude to publish unasked.  | Medium | `rewrite` (H4). All projects                                                              |
| 6   | `~/.claude/skills/repo-review/SKILL.md:37-38`     | "confirm with the user before large changes"                                                                           | G2 Blanket approval requirements | It is category-scoped ("large"), with no reason given. `:44-45` already names the real gates. The model will stop on routine fixes.                                                                                | Medium | `rewrite` (H5) — proposed only. All projects                                              |
| 7   | `~/.claude/skills/repo-review/SKILL.md:46`        | "Keep the reviews/ reports short (≤1 page each)."                                                                      | 1f numeric ceiling               | A numeric cap tuned against rambling models. State the reader's need instead.                                                                                                                                      | Medium | `rewrite` (H6). All projects                                                              |
| 8   | `~/.claude/CLAUDE.md:127-135`                     | "## Session Retro Notes" (7 single-incident rules, e.g. `:135` "ask which one after at most 2 lookup calls")           | G2 recency trap                  | One session's stumble can become a permanent rule. Without git history or transcripts, the audit cannot tell which ones still help.                                                                                | Low    | `flag` — re-check each at the next retro                                                  |
| 9   | `Documents/CLAUDE.md:52` vs `:14`                 | "Never hand her a menu of nine options … Three, with trade-offs." vs "When she is stuck, give exactly 3 options"       | G2 duplication with drift        | `:14` applies only when she is stuck. `:52` has no condition, so it can read as "always three". Leaving it alone is reasonable if that is intended.                                                                | Low    | `flag`                                                                                    |
| 10  | `~/.claude/CLAUDE.md:51`                          | "return ≤5-line summaries"                                                                                             | 1f numeric ceiling               | It works as an inter-agent contract that saves parent context, not as a cap on reasoning. It may be load-bearing.                                                                                                  | Low    | `flag`                                                                                    |

### Plugins (reported only — no edits proposed)

- `superpowers/7.0.2/skills/using-superpowers/SKILL.md` (injected every
  session by a SessionStart hook): "EXTREMELY-IMPORTANT", "YOU DO NOT HAVE A
  CHOICE", "even a 1% chance … you ABSOLUTELY MUST invoke the skill". These
  are 1a boosters in behavioral text, not trigger text. On current models they
  push skill calls for trivial tasks. Fix upstream, or turn the plugin off if
  that over-triggering shows up.
- Ponytail's "ship-then-ask" and the Learning output style's `TODO(human)`
  requests conflict with `Documents/CLAUDE.md:13` and `:24`. That file
  already resolves this explicitly (`:9`, `:13`), so no action is needed.
- `hallmark/SKILL.md`: one all-caps hit and no other signals. No findings.

## Proposed diff

One hunk per finding. Hunks marked **[all projects]** edit `~/.claude/`
files that load in every project.

**Status (2026-12-04):** H2–H6 applied on the owner's "apply all". H1 was
already rewritten in `~/.claude/CLAUDE.md` by a separate edit before this
one landed, to the same effect, so it was not re-applied. Finding 1 (branch
deletion conflict) is still open, pending the owner's choice. The
`~/.claude/` files are not under version control; only H3 and this record
are in the repo.

**H1 — `~/.claude/CLAUDE.md:66-74` [all projects]**

```diff
-When given a PDF, large document, or any file likely to exceed 10,000 tokens:
-
-1. Process it fully
-2. Output a compressed `.md` summary capturing all key info, structure, and data
-3. Save it as `[original-filename]-summary.md` in the working directory
-4. Confirm the file was saved — reuse the summary in future sessions instead of re-processing the original
-   When both a `.md` summary and the original file are present, always prefer reading the summary.
+When I give you a PDF or a large document (over ~10,000 tokens) to work from — not source code, logs, or skill and tool reference files:
+
+1. Process it fully.
+2. Save a compressed `.md` summary of its key info, structure, and data as `[original-filename]-summary.md` in the working directory, and confirm it saved.
+3. In later sessions, read the summary instead of the original, unless the original is newer than the summary.
```

**H2 — `~/.claude/CLAUDE.md:91-92` [all projects]**

```diff
 - Brief subagents to commit with `git commit -F -` fed by a plain heredoc, or a
-  single-line `-m`; never `-m "$(cat <<EOF ...)"` — it hung an agent for 6h.
+  single-line `-m`; never `-m "$(cat <<EOF ...)"`, which can hang the shell.
```

**H3 — `CLAUDE.md:23`**

```diff
-## Merging and CI (learned 2026-09-06)
+## Merging and CI
```

**H4 — `~/.claude/CLAUDE.md:9`, `:26`, `:62` [all projects]**

```diff
-- In any repo containing `ROADMAP.md`: read it at session start, state the current stage and the next unchecked item BEFORE doing anything else, and let that stage's listed skills drive the work.
+- In any repo containing `ROADMAP.md`: read it at session start, state the current stage and the next unchecked item before doing anything else, and let that stage's listed skills drive the work.
@@
-1. STOP — do not blindly retry the same call.
+1. Do not retry the same call blindly.
@@
-- After a restart or limit hit: check worktrees, branches, and open PRs BEFORE relaunching anything — agents and their work often survive.
+- After a restart or limit hit: check worktrees, branches, and open PRs before relaunching anything — agents and their work often survive.
```

**H5 — `~/.claude/skills/repo-review/SKILL.md:37-38` [all projects] — proposed only**

```diff
-   does the README sell the project? Is the first screenshot impressive? List
-   remaining gaps, ranked by impact, and confirm with the user before large
-   changes.
+   does the README sell the project? Is the first screenshot impressive? List
+   remaining gaps, ranked by impact; fixes covered by the ask-first list in
+   Rules wait for the user.
```

**H6 — `~/.claude/skills/repo-review/SKILL.md:46` [all projects]**

```diff
-- Keep the reviews/ reports short (≤1 page each).
+- Keep each reviews/ report skimmable: findings and the fixes applied, no narrative.
```
