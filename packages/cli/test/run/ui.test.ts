import { expect, test } from "bun:test"
import { EOL } from "node:os"
import path from "node:path"

test("empty separates blocks after printer output", async () => {
  const child = Bun.spawn(
    [
      process.execPath,
      "-e",
      `import { empty, println } from ${JSON.stringify(path.join(import.meta.dir, "../../src/run/ui.ts"))}; empty(); empty(); println("a"); empty(); println("b"); empty();`,
    ],
    { stdout: "ignore", stderr: "pipe" },
  )
  const [stderr] = await Promise.all([new Response(child.stderr).text(), child.exited])
  expect(child.exitCode).toBe(0)
  expect(stderr).toBe(["[0m", "a", "[0m", "b", "[0m", ""].join(EOL))
})
