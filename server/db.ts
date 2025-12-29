import 'dotenv/config';
import * as schema from "@shared/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { neonConfig, Pool as NeonPool } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-serverless";
import ws from "ws";

const DB_TYPE = process.env.DB_TYPE || "local";

let db: any;

if (DB_TYPE === "neon") {
  // ✅ Neon Cloud
  neonConfig.webSocketConstructor = ws;

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required for Neon");
  }

  const pool = new NeonPool({ connectionString: process.env.DATABASE_URL });
  db = drizzleNeon(pool, { schema });

  console.log("✅ Using NEON cloud database");

} else {
  // ✅ Local PostgreSQL
  const pool = new Pool({
    host: process.env.PGHOST || "localhost",
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
    port: Number(process.env.PGPORT) || 5432,
  });

  db = drizzle(pool, { schema });

  console.log("✅ Using LOCAL PostgreSQL");
}

export { db };
