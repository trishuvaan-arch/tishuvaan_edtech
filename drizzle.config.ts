import { defineConfig } from "drizzle-kit";
import 'dotenv/config';

const DB_TYPE = process.env.DB_TYPE || "local";

if (DB_TYPE === "neon") {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required for Neon");
  }
} else {
  // Local
  if (!process.env.DATABASE_URL) {
    const host = process.env.PGHOST || "localhost";
    const user = process.env.PGUSER || "postgres";
    const password = process.env.PGPASSWORD || "postgres";
    const db = process.env.PGDATABASE || "course_app";
    const port = process.env.PGPORT || "5432";

    process.env.DATABASE_URL = `postgresql://${user}:${password}@${host}:${port}/${db}`;
  }
}

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
