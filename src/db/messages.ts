import { asc, eq } from "drizzle-orm";
import { getDb } from "./index.js";
import { messages } from "./schema.js";
import type { Message, MessageDirection } from "../types/db.js";

export interface CreateMessageInput {
  sessionId: number;
  direction: MessageDirection;
  body: string;
  // Twilio MessageSid — unique, used to dedupe webhook retries. Optional.
  twilioSid?: string;
}

/** Persists a single inbound or outbound message. */
export async function createMessage(input: CreateMessageInput): Promise<Message> {
  const db = getDb();
  const [message] = await db.insert(messages).values(input).returning();
  return message;
}

/**
 * Returns a session's messages ordered oldest→newest, capped at `limit`.
 * Used to rebuild the conversation history passed to the model.
 */
export async function getRecentMessages(
  sessionId: number,
  limit = 20
): Promise<Message[]> {
  const db = getDb();
  return db.query.messages.findMany({
    where: eq(messages.sessionId, sessionId),
    orderBy: asc(messages.createdAt),
    limit,
  });
}

/** Updates an existing message (e.g. to correct the body or attach a SID). */
export async function updateMessage(
  id: number,
  fields: Partial<Omit<CreateMessageInput, "sessionId">>
): Promise<Message> {
  const db = getDb();
  const [message] = await db
    .update(messages)
    .set(fields)
    .where(eq(messages.id, id))
    .returning();
  return message;
}
