import { Schema } from "effect"
import { descending } from "./identifier.js"
import { statics } from "./schema.js"

export const SessionID = Schema.String.check(
  Schema.isStartingWith("ses"),
  // A malformed caller-supplied ID (for example two IDs joined by a newline) must fail at the boundary.
  Schema.makeFilter((value: string) => !/\s|\p{Cc}/u.test(value), {
    expected: "a session ID without whitespace or control characters",
  }),
).pipe(
  Schema.brand("SessionID"),
  Schema.annotate({ identifier: "Session.ID" }),
  statics((schema) => ({
    create: () => schema.make("ses_" + descending()),
  })),
)
export type SessionID = typeof SessionID.Type
