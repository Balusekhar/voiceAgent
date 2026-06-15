import { and, desc, eq, inArray } from "drizzle-orm";
import { getDb } from "./index.js";
import { calls, tasks } from "./schema.js";
import type { Call } from "../types/db.js";

export interface SaveCallInput {
  taskId: number;
  vapiCallId: string;
}

/** Persists a freshly-placed call as a pending `calls` row. */
export async function saveCall(input: SaveCallInput): Promise<Call> {
  const db = getDb();
  const [created] = await db.insert(calls).values(input).returning();
  return created;
}

export interface UpdateCallFields {
  status?: Call["status"];
  recordingUrl?: string | null;
  summary?: string | null;
}

/**
 * Updates a call by its Vapi id (the correlation key carried on every webhook).
 * Returns the updated row, or `undefined` if no matching call exists.
 */
export async function updateCallByVapiId(
  vapiCallId: string,
  fields: UpdateCallFields
): Promise<Call | undefined> {
  const db = getDb();
  const [updated] = await db
    .update(calls)
    .set(fields)
    .where(eq(calls.vapiCallId, vapiCallId))
    .returning();
  return updated;
}

/**
 * Fetches a call by its Vapi id along with the task → session → user chain, so
 * the webhook can relay the result to the right user.
 */
export async function getCallByVapiId(vapiCallId: string) {
  const db = getDb();
  return db.query.calls.findFirst({
    where: eq(calls.vapiCallId, vapiCallId),
    with: {
      task: {
        with: {
          session: { with: { user: true } },
        },
      },
    },
  });
}

/**
 * Returns an in-flight (`pending`) call for a task, if one exists. Used to stop
 * `placeCall` from dialing the same task twice.
 */
export async function getPendingCallForTask(
  taskId: number
): Promise<Call | undefined> {
  const db = getDb();
  return db.query.calls.findFirst({
    where: and(eq(calls.taskId, taskId), eq(calls.status, "pending")),
    orderBy: desc(calls.createdAt),
  });
}

/** Returns the most recent call for a session (newest first), if any. */
export async function getLatestCallForSession(
  sessionId: number
): Promise<Call | undefined> {
  const db = getDb();
  // calls → task → session; filter by joining through tasks for the session.
  const sessionTasks = await db.query.tasks.findMany({
    where: eq(tasks.sessionId, sessionId),
    columns: { id: true },
  });
  const taskIds = sessionTasks.map((t) => t.id);
  if (taskIds.length === 0) return undefined;

  return db.query.calls.findFirst({
    where: inArray(calls.taskId, taskIds),
    orderBy: desc(calls.createdAt),
  });
}
