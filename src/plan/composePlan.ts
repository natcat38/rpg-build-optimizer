/**
 * The plan (ADR-0019): composes the recommended Abyss teams into an optimised
 * build for each of the eight members over one shared inventory, plus a single
 * farming list, and renders it.
 * @packageDocumentation
 */

/**
 * Two recommended teams turned into eight exact optimisations plus one farming
 * list.
 *
 * Artifacts are allocated greedily — each member is optimised over what earlier
 * members left, and the winning build's five pieces leave the pool.
 * // ponytail: greedy allocation in priority order — a joint 8-way assignment
 * // would be exponentially larger for a marginal gain over "the carry gets
 * // first pick", which is what a player would do anyway.
 */
import type {
  Artifact,
  Objective,
  OptimizeRequest,
  OptimizeResult,
  Slot,
} from '../game/types';
import { SLOTS } from '../game/types';
import type { RosterEntry } from '../import/good';
import type { Role } from '../teams/types';
import type { TeamInstance } from '../teams/recommend';
import { META_TARGETS, metaToConstraints } from '../meta/metaTargets';
import { computeGapReport } from '../meta/gap';
import { getDamageProfile } from '../damage/profiles';
import { genshinAdapter } from '../game/genshin/adapter';
import { formatSetName, SLOT_LABELS, statLabel } from '../labels';

export interface PlanMemberBuild {
  characterKey: string;
  objective: Objective;
  /** The weapon the build uses: the one worn, or a better one nobody wears. */
  weaponKey?: string;
  result: OptimizeResult;
  /** The guide's rules could not all be met, so this is the closest build. */
  closest: boolean;
  /** Human-readable notes: pieces from this member's meta set that a
   *  higher-priority member already claimed. */
  conflicts: string[];
}

export interface Plan {
  teams: [TeamInstance, TeamInstance];
  builds: PlanMemberBuild[]; // 8 entries, team order then priority order
  farming: string[]; // deduped, name-prefixed: gear, stats and weapons missing
}

/** Injected so tests run the solver directly and the app runs it in a worker. */
export type RunOptimize = (
  req: OptimizeRequest,
  inventory: Artifact[],
) => Promise<OptimizeResult>;

/** Carries do the most damage and want first pick of the gear. */
const ROLE_PRIORITY: Record<Role, number> = {
  'on-field-dps': 0,
  'off-field-dps': 1,
  buffer: 2,
  applicator: 2,
  battery: 2,
  sustain: 2,
};

function orderedMembers(team: TeamInstance): TeamInstance['members'] {
  // Stable within equal priority, so the archetype's own slot order breaks ties.
  return team.members
    .map((m, i) => ({ m, i }))
    .sort(
      (a, b) => ROLE_PRIORITY[a.m.role] - ROLE_PRIORITY[b.m.role] || a.i - b.i,
    )
    .map((x) => x.m);
}

/** The set keys a character's meta recipe asks for, for conflict reporting. */
function metaSetKeys(characterKey: string): string[] {
  const req = META_TARGETS[characterKey]?.setRequirement;
  if (!req) return [];
  return req.kind === '2+2' ? [...req.setKeys] : [req.setKey];
}

/** Pieces this member's meta set wants that someone else took. */
const conflictsFor = (key: string, taken: Artifact[]): string[] =>
  taken
    .filter((a) => metaSetKeys(key).includes(a.setKey))
    .map(
      (a) => `A ${a.setKey} ${a.slot} went to an earlier member of the plan.`,
    );

/** What this member still needs. `shared`: others already took pieces, so the
 *  pool is no longer everything the player owns. */
function missingLines(
  { characterKey: key, result }: PlanMemberBuild,
  req: OptimizeRequest,
  pool: Artifact[],
  shared: boolean,
): string[] {
  const meta = META_TARGETS[key];
  const best = result.status === 'ok' ? result.builds[0] : null;
  const gap = meta && computeGapReport(meta, pool, best);
  const need = req.constraints.minStats?.er_pct;
  const have = best?.totals.er_pct;
  return [
    ...(gap?.feasibility ?? []).map((line) =>
      shared
        ? line.replace(/^You own/, 'After the other builds, you have')
        : line,
    ),
    ...(gap?.shortfalls ?? []),
    // The gap report only knows the recipe's target, not the damage profile's.
    ...(need && have !== undefined && have < need && meta?.erTarget == null
      ? [`Energy Recharge is ${have.toFixed(0)}%, and ${need}% is needed.`]
      : []),
    ...(best ? wrongMains(key, best.artifactIds, pool) : []),
  ];
}

/** Main stats the build had to give up, and the piece that would fix each. */
function wrongMains(
  key: string,
  ids: Record<Slot, string>,
  pool: Artifact[],
): string[] {
  const mains = META_TARGETS[key]?.mains ?? {};
  const sets = metaSetKeys(key).map(formatSetName).join(' or ');
  return SLOTS.flatMap((slot) => {
    const want = mains[slot];
    const worn = pool.find((a) => a.id === ids[slot])?.mainStat;
    return want && worn && worn !== want
      ? [
          `The closest build has a ${SLOT_LABELS[slot]} with ${statLabel(worn)}. Look for one from ${sets} with ${statLabel(want)}.`,
        ]
      : [];
  });
}

/** Which weapon to build with, and what to say about it. Follows the guide's
 *  first pick only: weapon passives are not modelled, so two weapons cannot be
 *  compared by damage here. */
function chooseWeapon(
  key: string,
  roster: Record<string, RosterEntry>,
  spares: Record<string, number>,
  givenOut: ReadonlySet<string>,
): { weaponKey?: string; line?: string } {
  const worn = roster[key]?.weaponKey;
  const { weapon: best, weaponAccessible: easier } = META_TARGETS[key] ?? {};
  const name = (k: string) => genshinAdapter.weapon(k)?.name ?? k;
  if (!best || worn === best || !genshinAdapter.weapon(best))
    return { weaponKey: worn };
  if (best in spares && !givenOut.has(best))
    return {
      weaponKey: best,
      line: `Equip ${name(best)}. Nobody wears it, and it is the guide's first pick.${
        spares[best] < (roster[key]?.buildLevel ?? 90)
          ? ` Yours is level ${spares[best]}, and this build assumes it is raised to ${roster[key]?.buildLevel ?? 90}.`
          : ''
      }`,
    };
  if (!worn) return {};
  const wearer = Object.keys(roster).find((k) => roster[k].weaponKey === best);
  const where = wearer
    ? `${genshinAdapter.characterName(wearer)} is wearing it`
    : givenOut.has(best)
      ? 'it went to an earlier member of the plan'
      : "you don't own it";
  return {
    weaponKey: worn,
    line: `The weapon is ${name(worn)}. The guide's first pick is ${name(best)}, but ${where}.${
      easier && easier !== worn && genshinAdapter.weapon(easier)
        ? ` Its pick that is easier to get is ${name(easier)}.`
        : ''
    }`,
  };
}

/** For a member whose full recipe is out of reach, the closest build: first with less
 *  Energy Recharge, then with other main stats, then without the set. */
async function closestBuild(
  req: OptimizeRequest,
  pool: Artifact[],
  run: RunOptimize,
): Promise<{ result: OptimizeResult; objective: Objective } | undefined> {
  const { minStats, ...rules } = req.constraints;
  const want = minStats?.er_pct;
  // ponytail: average damage barely prunes without these rules and can take
  // minutes, so the closest build is ranked by crit value instead.
  const objective =
    req.objective === 'avg_damage' ? 'crit_value' : req.objective;
  for (const constraints of [
    rules,
    { ...rules, mainStatLocks: undefined },
    { ...rules, setRequirement: undefined },
    {},
  ]) {
    const most = await run(
      { ...req, constraints, objective: want ? 'er_pct' : objective },
      pool,
    );
    if (most.status !== 'ok') continue;
    if (!want) return { result: most, objective };
    const reach = (most.builds[0].totals.er_pct ?? 0) - 0.01;
    const result = await run(
      {
        ...req,
        objective,
        constraints: {
          ...constraints,
          minStats: { er_pct: Math.min(want, reach) },
        },
      },
      pool,
    );
    if (result.status === 'ok') return { result, objective };
  }
}

export async function composePlan(
  teams: [TeamInstance, TeamInstance],
  roster: Record<string, RosterEntry>,
  inventory: Artifact[],
  runOptimize: RunOptimize,
  onProgress?: (done: number, total: number) => void,
  spares: Record<string, number> = {},
): Promise<Plan> {
  // Better team first: its members get first pick of the shared inventory.
  const ordered = [...teams].sort((a, b) => b.score - a.score);
  const queue = ordered.flatMap(orderedMembers);
  const total = queue.length;

  let pool = inventory;
  const taken: Artifact[] = [];
  const givenOut = new Set<string>();
  let done = 0;

  const claim = (result: OptimizeResult) => {
    if (result.status !== 'ok') return;
    const { artifactIds } = result.builds[0];
    const ids = new Set<string>(SLOTS.map((s: Slot) => artifactIds[s]));
    taken.push(...pool.filter((a) => ids.has(a.id)));
    pool = pool.filter((a) => !ids.has(a.id));
  };

  // First pass: everyone who can meet the guide in full. A closest build made
  // now could use up the set a later member needs for a complete one.
  const members: { build: PlanMemberBuild; req?: OptimizeRequest }[] = [];
  const lines: string[][] = [];
  for (const { characterKey: key } of queue) {
    const entry = roster[key] ?? {};
    const meta = META_TARGETS[key];
    const profile = getDamageProfile(key);
    const objective: Objective = profile
      ? 'avg_damage'
      : (meta?.objective ?? 'crit_value');
    const { weaponKey, line } = chooseWeapon(key, roster, spares, givenOut);
    lines.push(line ? [line] : []);
    if (weaponKey && weaponKey !== entry.weaponKey) givenOut.add(weaponKey);
    const build: PlanMemberBuild = {
      characterKey: key,
      objective,
      weaponKey,
      result: { status: 'infeasible', explored: 0, pruned: 0 },
      closest: false,
      conflicts: conflictsFor(key, taken),
    };
    if (!weaponKey) {
      members.push({ build });
      lines[lines.length - 1].push(
        'No weapon equipped in your export — equip one to plan a build.',
      );
      onProgress?.(++done, total);
      continue;
    }

    const constraints = meta ? metaToConstraints(meta) : {};
    if (
      profile?.erRequirement != null &&
      constraints.minStats?.er_pct == null
    ) {
      constraints.minStats = {
        ...constraints.minStats,
        er_pct: profile.erRequirement,
      };
    }
    const req: OptimizeRequest = {
      characterKey: key,
      weaponKey,
      buildLevel: entry.buildLevel ?? 90,
      constraints,
      objective,
      topK: 1,
    };
    build.result = await runOptimize(req, pool);
    members.push({ build, req });
    if (build.result.status !== 'ok') continue;
    lines[lines.length - 1].push(...missingLines(build, req, pool, false));
    claim(build.result);
    onProgress?.(++done, total);
  }

  // Second pass: the rest get the closest build from what is left.
  for (const [i, { build, req }] of members.entries()) {
    if (!req || build.result.status === 'ok') continue;
    build.conflicts = conflictsFor(build.characterKey, taken);
    const found = await closestBuild(req, pool, runOptimize);
    if (found) Object.assign(build, found, { closest: true });
    lines[i].push(...missingLines(build, req, pool, taken.length > 0));
    claim(build.result);
    onProgress?.(++done, total);
  }

  const farming = [
    ...new Set(
      members.flatMap(({ build }, i) =>
        lines[i].map(
          (line) =>
            `${genshinAdapter.characterName(build.characterKey)}: ${line}`,
        ),
      ),
    ),
  ];
  return { teams, builds: members.map((m) => m.build), farming };
}
