# Architecture (MVP foundation)

## Principles

- **One deployable Next.js app** (modular monolith). No separate services until there is a measured need.
- **Server-first**: pages are React Server Components; client components only where interaction requires it
  (navigation drawer, locale switcher, chat composer).
- **Honest degradation**: every integration (database, model providers) reports its real state.
  Nothing pretends to work.
- **Secrets stay on the server**: `src/lib/env.ts` validates env with Zod; DB access is guarded by `server-only`.

## Layout

```
assistant/
├─ messages/{en,ar}.json        # Typed message catalogs (en is the source of truth for types)
├─ drizzle/                     # Generated SQL migrations (committed)
├─ src/
│  ├─ proxy.ts                  # Next 16 "proxy" (formerly middleware): locale detection/redirect
│  ├─ i18n/                     # routing (locales, RTL), request config, locale-aware navigation
│  ├─ app/
│  │  ├─ [locale]/layout.tsx    # Root <html lang dir>, fonts, providers, app shell
│  │  ├─ [locale]/page.tsx      # Home dashboard (live system status)
│  │  ├─ [locale]/chat/page.tsx # Chat shell
│  │  ├─ api/chat/route.ts      # Chat API contract (validation + explicit unavailability)
│  │  └─ api/health/route.ts    # Real DB round-trip health check
│  ├─ components/
│  │  ├─ layout/                # AppShell, Sidebar (lg+), MobileNav drawer, LocaleSwitcher
│  │  ├─ dashboard/             # SystemStatus
│  │  ├─ chat/                  # ChatView, MessageList, Composer, typed API client
│  │  └─ ui/                    # Button, Card, EmptyState, icons
│  └─ lib/
│     ├─ env.ts                 # Zod-validated server env
│     ├─ db/                    # schema, lazy pooled client, health check
│     ├─ ai/providers.ts        # Provider registry (presence detection only)
│     └─ chat/                  # Request/response contracts + pure handler
└─ tests/                       # Vitest unit, route and component tests
```

## Key decisions

| Decision | Why |
|---|---|
| **Drizzle over Prisma** | No binary query engine or codegen step, SQL-first migrations, small runtime, excellent TS inference. |
| **postgres.js driver** | Fast, zero native deps, works with any standard PostgreSQL (local, Neon, RDS, Supabase). |
| **next-intl** with `/en`, `/ar` prefixes | SEO-friendly, shareable localized URLs, server-component support, ICU plurals (Arabic has 6 forms). |
| **Logical CSS properties** (`ms-`, `start-`, `border-e`) | One stylesheet serves LTR and RTL; directional icons flip with `rtl:`. |
| **TypeScript 5.9, not 7.0** | `eslint-config-next` 16.5 supports TypeScript `<6.1`. |
| **ESLint 9, not 10** | Broadest compatibility with the Next.js lint plugins. |
| **Auth deferred** | Not in this phase's scope. The `users` table matches the core user shape used by Better Auth / Auth.js so either can map onto it. |

## Data model (initial)

- `users`: id (text), name, email (unique), email_verified, image, locale, timestamps
- `conversations`: uuid, user_id → users (cascade), title, archived_at, timestamps; index (user_id, updated_at)
- `messages`: uuid, conversation_id → conversations (cascade), role enum, content, provider, model, created_at; index (conversation_id, created_at)

Memory and browser-task tables are intentionally deferred until their designs are settled.

## Suggested next phases

1. **Authentication**: Better Auth (Drizzle adapter) with email + OAuth; protect `/[locale]/*` and the API routes.
2. **Model provider layer**: a `ModelProvider` interface (stream, tool calls) with Anthropic/OpenAI/Google adapters; streaming responses in `/api/chat`.
3. **Persistence**: save conversations/messages; conversation list in the sidebar and dashboard.
4. **Memory**: explicit, user-visible memory items (with pgvector if semantic recall is needed).
5. **Browser tasks**: an isolated worker (e.g. Playwright in a sandboxed container) behind a job queue, with user confirmation for consequential actions.
6. **Production hardening**: rate limiting, CSP, structured logging, error tracking, CI pipeline.
