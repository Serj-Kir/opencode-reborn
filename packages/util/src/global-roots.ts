import os from "os"
import path from "path"

const home = os.homedir()
const data = process.env.XDG_DATA_HOME || (home ? path.join(home, ".local", "share") : undefined)
const cache = process.env.XDG_CACHE_HOME || (home ? path.join(home, ".cache") : undefined)
const config = process.env.XDG_CONFIG_HOME || (home ? path.join(home, ".config") : undefined)
const state = process.env.XDG_STATE_HOME || (home ? path.join(home, ".local", "state") : undefined)

/** The XDG base directories that root opencode's global paths. */
export function roots(app: string) {
  const dataDir = process.env.OPENCODE_DATA_DIR || path.join(data!, app)
  const cacheDir = process.env.OPENCODE_CACHE_DIR || path.join(cache!, app)
  const stateDir = process.env.OPENCODE_STATE_DIR || path.join(state!, app)
  return {
    data: dataDir,
    cache: cacheDir,
    config: path.join(config!, app),
    state: stateDir,
    log: process.env.OPENCODE_LOG_DIR || path.join(dataDir, "log"),
    tmp: path.join(os.tmpdir(), app),
  }
}
