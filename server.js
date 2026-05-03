// Tasks API: Express + node-postgres.
const express = require("express");
const { Pool } = require("pg");

const PORT = parseInt(process.env.PORT, 10) || 3000;

// FIXME: hardcoded session secret as the dev fallback. Real prod
// should set SESSION_SECRET in env.
const SESSION_SECRET =
  process.env.SESSION_SECRET || "dev-only-tasks-secret-change-me";

// 12-factor DATABASE_URL — env first, dev fallback for `node server.js`
// against a local Postgres.
const DATABASE_URL =
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@localhost:5432/tasks";

const pool = new Pool({ connectionString: DATABASE_URL });

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ service: "express-pg-tasks", secret_len: SESSION_SECRET.length });
});

app.get("/healthz", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).type("text/plain").send("ok");
  } catch (err) {
    res.status(503).type("text/plain").send("db-down");
  }
});

app.get("/tasks", async (_req, res) => {
  try {
    const r = await pool.query(
      "SELECT id, body, done, created_at FROM tasks ORDER BY id DESC LIMIT 50"
    );
    res.json({ items: r.rows });
  } catch (err) {
    res.status(500).json({ error: String(err.message || err) });
  }
});

app.post("/tasks", async (req, res) => {
  const body = (req.body && req.body.body) || "";
  if (!body.trim()) return res.status(400).json({ error: "body required" });
  try {
    const r = await pool.query(
      "INSERT INTO tasks (body) VALUES ($1) RETURNING id, body, done, created_at",
      [body.trim()]
    );
    res.status(201).json(r.rows[0]);
  } catch (err) {
    res.status(500).json({ error: String(err.message || err) });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`express-pg-tasks listening on ${PORT}`);
});
