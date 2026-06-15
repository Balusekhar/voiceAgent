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
