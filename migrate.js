// Idempotent schema bootstrap. Real apps usually use a real migration
// tool (knex, drizzle, etc.); this fixture stays dependency-light.
const { Pool } = require("pg");

const DATABASE_URL =
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@localhost:5432/tasks";

const pool = new Pool({ connectionString: DATABASE_URL });

const SQL = `
CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  body TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

(async () => {
  try {
    await pool.query(SQL);
    console.log("migrate: tasks table ready");
  } catch (err) {
    console.error("migrate failed:", err.message || err);
    process.exit(1);
  } finally {
    await pool.end();
  }
})();
