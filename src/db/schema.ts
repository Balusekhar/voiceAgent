import { relations } from "drizzle-orm";
import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  phone: text("phone").notNull().unique(), // E.164 — identity
  name: text("name"), // used in every greeting
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const memories = pgTable("memories", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  content: text("content").notNull(), // freeform: "Alex (friend) +16474838389"
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const sessions = pgTable("sessions", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  status: text("status").notNull().default("open"), // open | done
  // drives the staleness check; bumped on every update (mirrors Prisma @updatedAt)
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const messages = pgTable("messages", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  sessionId: integer("session_id")
    .notNull()
    .references(() => sessions.id),
  direction: text("direction").notNull(), // inbound | outbound
  body: text("body").notNull(),
  twilioSid: text("twilio_sid").unique(), // dedupe Twilio retries (optional)
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const tasks = pgTable("tasks", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  sessionId: integer("session_id")
    .notNull()
    .references(() => sessions.id),
  type: text("type").notNull(), // call | booking | reminder
  goal: text("goal").notNull(), // "find out where Alex is"
  target: text("target"), // "Alex" / "Olive Garden"
  number: text("number"), // E.164, once resolved
  status: text("status").notNull().default("collecting"), // collecting | ready | calling | done | failed
});

export const calls = pgTable("calls", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  taskId: integer("task_id")
    .notNull()
    .references(() => tasks.id),
  vapiCallId: text("vapi_call_id").unique(),
  status: text("status").notNull().default("pending"), // pending | completed | failed
  recordingUrl: text("recording_url"),
  summary: text("summary"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// ---- Relations (for the Drizzle relational query API) ----

export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  memories: many(memories),
}));

export const memoriesRelations = relations(memories, ({ one }) => ({
  user: one(users, { fields: [memories.userId], references: [users.id] }),
}));

export const sessionsRelations = relations(sessions, ({ one, many }) => ({
  user: one(users, { fields: [sessions.userId], references: [users.id] }),
  messages: many(messages),
  tasks: many(tasks),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  session: one(sessions, { fields: [messages.sessionId], references: [sessions.id] }),
}));

export const tasksRelations = relations(tasks, ({ one, many }) => ({
  session: one(sessions, { fields: [tasks.sessionId], references: [sessions.id] }),
  calls: many(calls),
}));

export const callsRelations = relations(calls, ({ one }) => ({
  task: one(tasks, { fields: [calls.taskId], references: [tasks.id] }),
}));
