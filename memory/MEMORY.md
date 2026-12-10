# Memory index

- [Subagent "spend limit" = 5hr limit](subagent-spend-limit-is-5hr.md) — don't pause/escalate on that dispatch error; just retry.

## How this works (any agent, any machine)

This folder is the whole memory system — no `.claude/` needed. One fact per
file, this file is the index (one `- [Title](file.md) — hook` line each).
Frontmatter: `name`, `description`, `metadata.type` (user | feedback |
project | reference). Link related facts with `[[name]]`.

Search is just `grep -ril <keyword> memory/` — flat folder, one fact per file,
no index rebuild needed. If it ever outgrows one screen, group by `metadata.type`.
