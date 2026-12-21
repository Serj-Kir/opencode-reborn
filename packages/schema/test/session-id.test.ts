import { describe, expect, test } from "bun:test"
import { Schema } from "effect"
import { SessionID } from "../src/session-id.js"

const decode = Schema.decodeUnknownOption(SessionID)

describe("SessionID", () => {
  test("accepts generated and named IDs", () => {
    for (const id of ["ses_abc123", "ses_test", "ses_automation_1_-2"])
      expect(decode(id)._tag).toBe("Some")
  })

  test("rejects whitespace and control characters", () => {
    for (const id of ["ses_A\nses_A", "ses_A ses_B", "ses_A\tB", "ses_A\u0000B", "ses_A\u007fB"])
      expect(decode(id)._tag).toBe("None")
  })

  test("rejects IDs without the ses prefix", () => {
    expect(decode("msg_ses_A")._tag).toBe("None")
  })
})
