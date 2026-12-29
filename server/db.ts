import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

let pool: pg.Pool | null = null;
let db: any = null;

if (process.env.DATABASE_URL) {
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
  db = drizzle(pool, { schema });
} else {
  console.warn("DATABASE_URL not set. Running in development mode without database.");
  // Mock db for development
  db = null;
}

/**
 * Local dev only: if DATABASE_URL is set but the database can't be reached,
 * fall back to the no-database mode instead of crashing the server.
 * In production a bad connection still fails loudly.
 */
export async function fallBackIfDbUnreachable() {
  if (!pool || process.env.NODE_ENV === "production") return;
  try {
    await pool.query("select 1");
  } catch (err) {
    console.warn(
      `Database not reachable (${(err as Error).message}). Running without a database: nothing will be saved.`,
    );
    await pool.end().catch(() => {});
    pool = null;
    db = null;
  }
}

export { pool, db };
