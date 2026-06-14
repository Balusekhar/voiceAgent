import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import { config } from "../config.js";
import * as schema from "./schema.js";

// Constructed lazily (like the Twilio client) so a missing/placeholder
// DATABASE_URL doesn't crash the server at import time.
let _db: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  if (!_db) {
    const sql = neon(config.databaseUrl);
    _db = drizzle(sql, { schema });
  }
  return _db;
}

export { schema };
