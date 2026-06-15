import { and, desc, eq } from "drizzle-orm";
import { getDb } from "./index.js";
import { tasks } from "./schema.js";
import type { Task } from "../types/db.js";

export interface SaveTaskInput {
  sessionId: number;
  goal: string;
  target: string;
  number: string;
}

/**
 * Saves the call task for a session. If a pending task already exists in the
 * session, it is updated — the agent is refining the same request, so we must
 * not create a duplicate row. Otherwise a new pending task is created.
 */
export async function saveTask(input: SaveTaskInput): Promise<Task> {
  const db = getDb();

  const existing = await db.query.tasks.findFirst({
    where: and(eq(tasks.sessionId, input.sessionId), eq(tasks.status, "pending")),
    orderBy: desc(tasks.id),
  });

  if (existing) {
    const [updated] = await db
      .update(tasks)
      .set({ goal: input.goal, target: input.target, number: input.number })
      .where(eq(tasks.id, existing.id))
      .returning();
    return updated;
  }

  const [created] = await db.insert(tasks).values(input).returning();
  return created;
}

/**
 * Fetches a task by id along with its session → user chain, so callers can
 * resolve the delegating user's name. Returns `undefined` if not found.
 */
export async function getTaskWithUser(id: number) {
  const db = getDb();
  return db.query.tasks.findFirst({
    where: eq(tasks.id, id),
    with: { session: { with: { user: true } } },
  });
}

/**
 * Returns the session's most recent pending task — used when the agent asks to
 * place a call without naming a specific task id.
 */
export async function getLatestPendingTask(
  sessionId: number
): Promise<Task | undefined> {
  const db = getDb();
  return db.query.tasks.findFirst({
    where: and(eq(tasks.sessionId, sessionId), eq(tasks.status, "pending")),
    orderBy: desc(tasks.id),
  });
}

/** Updates a task's status (`pending` | `done` | `failed`). */
export async function updateTaskStatus(
  id: number,
  status: Task["status"]
): Promise<Task> {
  const db = getDb();
  const [updated] = await db
    .update(tasks)
    .set({ status })
    .where(eq(tasks.id, id))
    .returning();
  return updated;
}
