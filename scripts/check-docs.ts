/**
 * Documentation integrity check (run in CI via `npm run docs:check`).
 *
 * Guards against documentation drift that the existing CI does not catch:
 *   1. ADR numbering in docs/adr/ is contiguous (no gaps, no duplicates).
 *   2. knowledge/index.md lists every ADR (catches a stale knowledge bundle).
 *   3. Relative links resolve in CONTEXT.md, docs/adr/*.md and the working notes
 *      (CLAUDE.md, ROADMAP.md, docs/runbooks/, memory/).
 *   4. The working notes name only things that exist: backticked paths,
 *      "`symbol` in `file`" pairs, `npm run` scripts and ADR counts.
 *
 * Out of scope (owned by the OKF action, see .github/workflows/okf.yml):
 * the knowledge bundle's own root-relative `/domain/...` links.
 */

import * as fs from 'fs';
import * as path from 'path';

const root = process.cwd();
const ADR_DIR = path.join(root, 'docs', 'adr');
const KNOWLEDGE_INDEX = path.join(root, 'knowledge', 'index.md');
const CONTEXT = path.join(root, 'CONTEXT.md');

const errors: string[] = [];

/** ADR filenames like `0004-exact-branch-and-bound-optimisation.md`. */
const adrFiles = fs
  .readdirSync(ADR_DIR)
  .filter((f) => /^\d{4}-.*\.md$/.test(f))
  .sort();

// 1. Contiguous ADR numbering.
const numbers = adrFiles.map((f) => Number(f.slice(0, 4)));
const seen = new Set<number>();
for (const n of numbers) {
  if (seen.has(n))
    errors.push(`Duplicate ADR number ${String(n).padStart(4, '0')}`);
  seen.add(n);
}
for (let i = 1; i <= numbers.length; i++) {
  if (!seen.has(i)) {
    errors.push(`ADR numbering gap: missing ${String(i).padStart(4, '0')}`);
  }
}

// 2. knowledge/index.md lists every ADR.
const knowledgeIndex = fs.readFileSync(KNOWLEDGE_INDEX, 'utf-8');
for (const f of adrFiles) {
  if (!knowledgeIndex.includes(f)) {
    errors.push(`knowledge/index.md does not reference ADR file ${f}`);
  }
}

const markdownIn = (dir: string) =>
  fs
    .readdirSync(path.join(root, dir))
    .filter((f) => f.endsWith('.md'))
    .map((f) => path.join(root, dir, f));

/** Files an agent or the maintainer works from. */
const notes = [
  path.join(root, 'CLAUDE.md'),
  path.join(root, 'ROADMAP.md'),
  ...markdownIn('docs/runbooks'),
  ...markdownIn('memory'),
];

// 3. Relative links resolve. Scan CONTEXT.md, every ADR and the notes.
const linkSources = [
  CONTEXT,
  ...adrFiles.map((f) => path.join(ADR_DIR, f)),
  ...notes,
];
const inlineLink = /\]\(([^)]+)\)/g;
const refLink = /^\[[^\]]+\]:\s*(\S+)/gm;

function checkLinks(file: string): void {
  // A link inside a code block or code span is an example, not a link.
  const text = fs
    .readFileSync(file, 'utf-8')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '');
  const targets: string[] = [];
  for (const m of text.matchAll(inlineLink)) targets.push(m[1]);
  for (const m of text.matchAll(refLink)) targets.push(m[1]);

  for (const raw of targets) {
    const target = raw.trim();
    if (/^(https?:|mailto:)/i.test(target)) continue; // external
    if (target.startsWith('#')) continue; // same-page anchor
    if (target.startsWith('/')) continue; // root-relative: OKF action's job
    const filePart = target.split('#')[0];
    if (filePart === '') continue;
    const resolved = path.resolve(path.dirname(file), filePart);
    if (!fs.existsSync(resolved)) {
      errors.push(
        `Broken link in ${path.relative(root, file)}: "${target}" -> ${path.relative(root, resolved)}`,
      );
    }
  }
}

for (const file of linkSources) checkLinks(file);

// 4. What the notes name must still exist.
const npmScripts: Record<string, string> = JSON.parse(
  fs.readFileSync(path.join(root, 'package.json'), 'utf-8'),
).scripts;
/** A backticked repo path: has a slash and ends in `/` or a known extension. */
const repoPath =
  /`((?:[\w.-]+\/)+(?:[\w.-]+\.(?:ts|tsx|js|mjs|json|md|yml|css))?)`/g;
/** Build output and local-only folders, absent from a fresh checkout. */
const untracked = /^(\.claude|coverage|dist|node_modules)\//;
const symbolInFile = /`([A-Za-z_][\w.]*):?`\s+in\s+`([\w./-]+\.\w+)`/g;

for (const file of notes) {
  const text = fs.readFileSync(file, 'utf-8');
  const where = path.relative(root, file);

  for (const [, target] of text.matchAll(repoPath)) {
    if (untracked.test(target)) continue;
    // Docs also shorten `src/meta/gap.ts` to `meta/gap.ts`.
    const bases = [root, path.join(root, 'src'), path.dirname(file)];
    if (!bases.some((base) => fs.existsSync(path.join(base, target))))
      errors.push(`${where} names a path that does not exist: ${target}`);
  }
  for (const [, symbol, target] of text.matchAll(symbolInFile)) {
    const full = path.join(root, target);
    const source = fs.existsSync(full) ? fs.readFileSync(full, 'utf-8') : '';
    const parts = symbol.split('.');
    if (!parts.every((part) => new RegExp(`\\b${part}\\b`).test(source)))
      errors.push(`${where} says \`${symbol}\` is in ${target}, but it is not`);
  }
  for (const [, name] of text.matchAll(/\bnpm run ([\w:-]+)/g)) {
    if (!(name in npmScripts))
      errors.push(`${where} names a missing npm script: ${name}`);
  }
  for (const [, count] of text.matchAll(/\b(\d+) ADRs\b/g)) {
    if (Number(count) !== adrFiles.length)
      errors.push(
        `${where} counts ${count} ADRs; there are ${adrFiles.length}`,
      );
  }
}

// Report.
if (errors.length > 0) {
  console.error(`docs:check failed with ${errors.length} problem(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `docs:check OK — ${adrFiles.length} ADRs, contiguous and indexed; links and names resolve.`,
);
