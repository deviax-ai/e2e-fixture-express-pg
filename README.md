# express-pg-tasks

Express + node-postgres tasks API. Phase 2 fixture for the
[Deviax](https://github.com/deviax-ai/aura_deploy) e2e matrix —
exercises the Node-with-managed-Postgres path.

## Run locally

```sh
npm install
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/tasks \
  node migrate.js
npm start   # http://localhost:3000
```

## Routes

- `GET /` → `{service, secret_len}`
- `GET /healthz` → 200 ok / 503 db-down
- `GET /tasks` → list
- `POST /tasks {body}` → 201

## Seeded vibe-problems

| File | Line | What's wrong |
|---|---|---|
| `server.js` | 9-10 | Hardcoded `SESSION_SECRET` fallback (dev-only string in code) |
| no `Dockerfile` | — | Pipeline must generate one + run `node migrate.js` before app starts |

DATABASE_URL is correctly env-aware — managed Postgres injection just
works.

## License

MIT.
