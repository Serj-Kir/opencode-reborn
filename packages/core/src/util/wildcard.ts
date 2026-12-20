export * as Wildcard from "./wildcard.js"

const compiled = new Map<string, RegExp>()
const COMPILED_LIMIT = 512

function compile(pattern: string, ignoreCase: boolean) {
  const key = `${ignoreCase ? "i" : "s"}:${pattern}`
  const cached = compiled.get(key)
  if (cached) return cached

  let escaped = pattern
    .replaceAll("\\", "/")
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*")
    .replace(/\?/g, ".")

  if (escaped.endsWith(" .*")) escaped = escaped.slice(0, -3) + "( .*)?"

  const regex = new RegExp("^" + escaped + "$", ignoreCase ? "si" : "s")
  if (compiled.size >= COMPILED_LIMIT) compiled.delete(compiled.keys().next().value!)
  compiled.set(key, regex)
  return regex
}

/** Windows matches without case by default; `ignoreCase` overrides that per call (e.g. macOS file rules, or Linux sandboxes on Windows). */
export function match(input: string, pattern: string, ignoreCase = process.platform === "win32") {
  return compile(pattern, ignoreCase).test(input.replaceAll("\\", "/"))
}
