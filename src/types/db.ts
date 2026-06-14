import type {
  calls,
  memories,
  messages,
  sessions,
  tasks,
  users,
} from "../db/schema.js";

// Row types inferred from the Drizzle schema. `Select` = a fetched row,
// `Insert` = the shape accepted by `.insert()` (defaults/optional columns omitted).

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Memory = typeof memories.$inferSelect;
export type NewMemory = typeof memories.$inferInsert;

export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;

export type Message = typeof messages.$inferSelect;
export type NewMessage = typeof messages.$inferInsert;

// Domain unions for the free-text status/direction columns.
export type SessionStatus = "open" | "done";
export type MessageDirection = "inbound" | "outbound";

export type Task = typeof tasks.$inferSelect;
export type NewTask = typeof tasks.$inferInsert;

export type Call = typeof calls.$inferSelect;
export type NewCall = typeof calls.$inferInsert;
