export * as SubagentDepth from "./subagent-depth.js"

import { Effect } from "effect"
import { Config } from "../config.js"
import type { SessionSchema } from "./schema.js"

// Internal storage in session metadata for independent sessions spawned by another session. Their parent link is
// absent, so this keeps the spawning ancestry counted for the subagent depth limit.
const metadataKey = "$opencode_experimental_subagent_depth"

function base(session: SessionSchema.Info) {
  const value = session.metadata?.[metadataKey]
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : 0
}

/** Metadata marking a new independent session as a descendant at `depth`. */
export const metadata = (depth: number): SessionSchema.Metadata => ({ [metadataKey]: depth })

/** Absolute depth: stored base for cross-session spawns plus the parent chain. */
export const level = Effect.fnUntraced(function* <E>(
  session: SessionSchema.Info,
  sessions: { readonly get: (id: SessionSchema.ID) => Effect.Effect<SessionSchema.Info | undefined, E> },
) {
  let current = session
  let depth = base(session)
  while (current.parentID) {
    const parent = yield* sessions.get(current.parentID)
    if (!parent) break
    current = parent
    depth += 1
  }
  return depth
})

/** The configured limit if another generation of children would exceed it. */
export const reached = Effect.fnUntraced(function* <E>(
  parent: SessionSchema.Info,
  sessions: { readonly get: (id: SessionSchema.ID) => Effect.Effect<SessionSchema.Info | undefined, E> },
  config: Config.Interface,
) {
  const limit = Config.latest(yield* config.entries(), "experimental")?.subagent_depth ?? 2
  const depth = yield* level(parent, sessions)
  return depth >= limit ? limit : undefined
})
