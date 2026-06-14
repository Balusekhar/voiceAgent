import { eq } from "drizzle-orm";
import { getDb } from "./index.js";
import { users } from "./schema.js";
import type { User } from "../types/db.js";

/**
 * Upserts a user by phone number (E.164). If a user with this phone already
 * exists it is returned unchanged; otherwise a new record is created.
 *
 * @param phone The customer's phone number in E.164, e.g. "+19452684591".
 */
export async function findOrCreateUser(phone: string): Promise<User> {
  const db = getDb();

  // Insert if new; do nothing if the phone already exists. `phone` is unique.
  const [created] = await db
    .insert(users)
    .values({ phone })
    .onConflictDoNothing({ target: users.phone })
    .returning();
  if (created) return created;

  // Already existed — fetch and return it.
  const existing = await db.query.users.findFirst({
    where: eq(users.phone, phone),
  });
  // Guaranteed present: either we just inserted it or it was already there.
  return existing!;
}
