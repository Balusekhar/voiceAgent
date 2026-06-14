import { and, desc, eq } from "drizzle-orm";
import { getDb } from "./index.js";
import { sessions } from "./schema.js";
import type { Session, SessionStatus } from "../types/db.js";

/** Creates a new (open) session for a user. */
export async function createSession(userId: number): Promise<Session> {
  const db = getDb();
  const [session] = await db.insert(sessions).values({ userId }).returning();
  return session;
}

/**
 * Updates a session. `updatedAt` is bumped automatically by the schema's
 * `$onUpdate` hook. Typically used to close a session (`status: "done"`).
 */
export async function updateSession(
  id: number,
  fields: { status?: SessionStatus }
): Promise<Session> {
  const db = getDb();
  const [session] = await db
    .update(sessions)
    .set(fields)
    .where(eq(sessions.id, id))
    .returning();
  return session;
}

/**
 * Returns the user's current open session, or creates a new one if every
 * existing session is done. Picks the most recently updated open session.
 */
export async function getOrCreateSession(userId: number): Promise<Session> {
  const db = getDb();

  const open = await db.query.sessions.findFirst({
    where: and(eq(sessions.userId, userId), eq(sessions.status, "open")),
    orderBy: desc(sessions.updatedAt),
  });
  if (open) return open;

  return createSession(userId);
}
