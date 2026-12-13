# Meridian — Personal AI Assistant (foundation)

> "Meridian" is a working name. Change it in `messages/*.json` (`Brand.name`, `Metadata.*`).

This is the **foundation** of an original AI personal assistant: application shell, bilingual UI
(English + Arabic/RTL), database layer, and tests. **No AI functionality is implemented yet**:
the chat UI talks to a real API route that returns an explicit error until a model provider is integrated.

It lives in its own directory (`assistant/`) and shares nothing with the rest of this repository.

## Stack

| Concern | Choice | Version |
|---|---|---|
| Framework | Next.js (App Router, Turbopack) | 16.5 |
| UI | React | 19.3 |
| Language | TypeScript (strict, `noUncheckedIndexedAccess`) | 5.9 |
| Styling | Tailwind CSS (CSS-first `@theme` tokens) | 4.3 |
| i18n | next-intl (locale-prefixed routes, typed messages) | 4.17 |
| Database | PostgreSQL + Drizzle ORM + postgres.js | PG 14+ / 0.45 |
| Validation | Zod | 4.6 |
| Tests | Vitest + Testing Library (jsdom) | 5.1 |

## Requirements

- Node.js **22.12+** (tested on 22.23)
- PostgreSQL **14+** (local install, or Docker via `docker-compose.yml`)

## Quick start

```bash
cd assistant
npm ci
cp .env.example .env.local          # then edit values if needed

# Database (choose one)
docker compose up -d postgres       # option A: Docker
#   option B: an existing local PostgreSQL. Create a role + database matching DATABASE_URL.

npm run db:migrate                  # applies drizzle/*.sql
npm run dev                         # http://localhost:3000  → redirects to /en
```

Open `http://localhost:3000/en` or `http://localhost:3000/ar` (RTL).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generate route types and run `tsc --noEmit` |
| `npm test` | Unit and component tests |
| `TEST_DATABASE_URL=… npm test` | Also runs the live PostgreSQL integration test |
| `npm run db:generate` | Generate a migration after editing `src/lib/db/schema.ts` |
| `npm run db:migrate` | Apply pending migrations |
| `npm run db:studio` | Drizzle Studio (local DB browser) |

## Environment variables

See `.env.example`. All are optional at boot; features degrade explicitly when missing.

| Variable | Required | Notes |
|---|---|---|
| `DATABASE_URL` | For persistence | `postgres://` or `postgresql://` URL. Validated at startup; the value is never logged. |
| `NEXT_PUBLIC_APP_URL` | No | Public base URL. Exposed to the browser; never put secrets in `NEXT_PUBLIC_*`. |
| `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY` | No | Only their **presence** is reported in the dashboard. No provider is called yet. |

## HTTP endpoints

- `GET /api/health` → `200 {status:"ok", database:{state:"connected"|"not_configured", …}}`, or `503` if the database is configured but unreachable.
- `POST /api/chat` `{ message, conversationId? }` → `400 invalid_request`, `503 provider_not_configured`, or `501 not_implemented`. It never fabricates a reply.

See `docs/ARCHITECTURE.md` for structure and next steps.
