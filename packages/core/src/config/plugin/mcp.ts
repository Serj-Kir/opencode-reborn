export * as ConfigMcpPlugin from "./mcp.js"

import type { EventDomain } from "@opencode/plugin/effect/event"
import { define } from "@opencode/plugin/effect/plugin"
import { Document, type Entry } from "@opencode/schema/config"
import { Global } from "@opencode/util/global"
import { Effect, Stream } from "effect"
import path from "node:path"
import { Config } from "../../config.js"
import { Mcp } from "../../mcp/index.js"
import { ConfigEntryObserver } from "./entry-observer.js"

function apply(mcp: Mcp.Interface, loaded: { readonly entries: readonly Entry[] }, global: Global.Interface) {
  return mcp.transform((editor) => {
    const documents = loaded.entries.filter((entry): entry is Document => entry.type === "document")
    // Global timeout defaults merge in config order; each server can override them.
    const timeout = Object.assign(
      {},
      ...documents.flatMap((entry) => (entry.info.mcp?.timeout ? [entry.info.mcp.timeout] : [])),
    )
    const servers = new Map<string, Mcp.ServerConfig>()
    for (const document of documents) {
      for (const [name, server] of Object.entries(document.info.mcp?.servers ?? {})) {
        // Apply defaults before folding: a project definition replaces the global server, including its scope.
        servers.set(
          name,
          server.type === "local" && document.path && path.dirname(document.path) === global.config
            ? { ...server, poolCwd: global.home, pool: server.pool ?? true }
            : server,
        )
      }
    }
    for (const [name, server] of servers) {
      if (editor.get(name)) continue
      editor.set(name, { ...server, timeout: { ...timeout, ...server.timeout } })
    }
  })
}

const observe = Effect.fnUntraced(function* (config: Config.Interface, event: EventDomain, mcp: Mcp.Interface) {
  const global = yield* Global.Service
  const loaded = yield* ConfigEntryObserver.observe(
    config,
    event,
    mcp.reload().pipe(Effect.catchCause((cause) => Effect.logError("failed to reload MCP config", { cause }))),
  )
  yield* apply(mcp, loaded, global)
})

export const Plugin = define({
  id: "opencode.config.mcp",
  effect: Effect.fn(function* (ctx) {
    const config = yield* Config.Service
    const mcp = yield* Mcp.Service
    yield* observe(config, ctx.event, mcp)
  }),
})

/** Registers the plugin against a raw config event stream, as tests drive it. */
export const register = Effect.fn("ConfigMCPPlugin.register")(function* (
  events: Stream.Stream<{ readonly type: string }, unknown>,
) {
  const config = yield* Config.Service
  const mcp = yield* Mcp.Service
  const subscribe = ({ types }: { readonly types?: ReadonlyArray<string> } = {}) =>
    events.pipe(Stream.filter((item) => !types || types.some((type) => type === item.type)))
  // The observer only uses the subscription as a trigger, so a raw test stream can stand in for the event domain.
  yield* observe(config, { subscribe } as EventDomain, mcp)
})
