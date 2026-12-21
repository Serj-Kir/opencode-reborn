import { expect, test } from "bun:test"
import { Effect } from "effect"
import { OauthRedirect } from "@opencode/core/oauth/redirect"

test("pasted redirect uses the error code when the description is empty", async () => {
  const result = await Effect.runPromise(
    OauthRedirect.pasted("http://127.0.0.1/callback?state=sign-in&error=access_denied&error_description=", "sign-in"),
  )
  expect(result.error).toBe("access_denied")
})
