# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this app does

An AI agent that makes **non-important phone calls on the user's behalf**. Busy people don't want to make low-stakes calls themselves, so they delegate them to the agent over WhatsApp. Examples a user might ask for:

- Call a restaurant to book a table
- Call a friend to ask if they're coming to the party
- Call a plumber
- Call a parent to check whether they took their medicine

The agent **only makes calls** — it does not send emails, texts, or operate on any other channel. When a user requests a call, the agent figures out the goal, collects the target person's name and phone number (asking for anything missing), and records it as a `tasks` row (`status: "pending"`) tied to the user's current open session. Numbers are US numbers and stored in E.164 (`+1...`). The conversation/agent flow lives in [src/ai.ts](src/ai.ts) (system prompt + `generateReply`) and [src/tools.ts](src/tools.ts) (the `addTask` tool).

## Rules for the codebase
- Put all the types in a types folder and import them from there.
- When ever a new route is added, at the end give me a curl and Postman request to test it.
- Always ask questions when you are not sure about anything before writing code.
- After writing code, if the user needs to do something may in code or in any dashboard, mention it in the last of your response. Mention it under **TODOs** heading.

## Commands

- `npm run dev` — run with hot reload (`tsx watch src/index.ts`); primary dev loop
- `npm run build` — compile TypeScript to `dist/`
- `npm start` — run compiled output (requires `build` first)
- `npm run typecheck` — `tsc --noEmit`; the only check in the repo (no linter or test runner configured)
- `npm run db:generate` — emit a SQL migration in `drizzle/` from the current schema
- `npm run db:migrate` — apply migration files to the database
- `npm run db:push` — push the schema straight to the database without a migration file (dev shortcut)
- `npm run db:studio` — open Drizzle Studio to browse data

There is no test framework yet. Endpoints are verified manually with `curl` against a running `npm run dev` server.

`db:push` is interactive: when it detects a destructive change (e.g. a type change Postgres can't cast in place) it prompts for confirmation, which fails in a non-TTY shell. Use `npx drizzle-kit push --force` to apply non-interactively, but note `--force` accepts data loss — only safe on empty/dev tables.

## Module system

This is **ESM** (`"module": "NodeNext"` in [tsconfig.json](tsconfig.json)). Relative imports must use explicit `.js` extensions even when importing `.ts` files — e.g. `import { config } from "./config.js"`. Omitting the extension will fail at runtime.

## Architecture

A small Express 5 + TypeScript HTTP server. Request flow: [src/index.ts](src/index.ts) (app setup, routers, 404 + error handler) → routers in `src/routes/` → service modules at `src/*.ts`.

Three conventions matter when extending it:

- **Env loading and validation is centralized in [src/config.ts](src/config.ts).** It imports `dotenv/config` and exposes a typed `config` object. The `required()` helper throws at import time if a variable is missing, so the server fails fast on misconfiguration. Add new secrets here rather than reading `process.env` elsewhere, and mirror them in [.env.example](.env.example).

- **External clients are constructed lazily.** Both the Twilio client in [src/twilio.ts](src/twilio.ts) (`getClient()`) and the Drizzle/Neon client in [src/db/index.ts](src/db/index.ts) (`getDb()`) build on first use, not at import. This is deliberate: the Twilio SDK validates the account SID eagerly (must start with `AC`), so eager construction would crash the whole server at boot when credentials are placeholders/missing. Keep new external clients lazy for the same reason — never construct one at module top level.

- **The error handler in [src/index.ts](src/index.ts) maps Twilio errors to HTTP responses** by reading the numeric `status` and `code` that Twilio REST errors carry. Route handlers should validate input and return `400` themselves, then forward everything else via `next(err)` to this central handler.

## Database (Drizzle + Neon Postgres)

- **Schema is the source of truth: [src/db/schema.ts](src/db/schema.ts).** Tables map the domain — `users` → `sessions` + `memories`, `sessions` → `messages` + `tasks`, `tasks` → `calls`. Primary keys are `integer().generatedAlwaysAsIdentity()` and foreign keys are plain `integer` columns wired with `.references()`; `relations()` blocks back them so the relational query API (`db.query.*`) works. After editing the schema, regenerate types and migrations and re-run `db:push`/`db:migrate`.

- **Row types live in [src/types/db.ts](src/types/db.ts)**, inferred from the schema with `$inferSelect` / `$inferInsert` (e.g. `User` / `NewUser`). Per the types-folder rule, import DB row shapes from here, not from the schema module.

- **`drizzle-kit` is configured in [drizzle.config.ts](drizzle.config.ts)** (dialect `postgresql`, reads `DATABASE_URL`, output to `drizzle/`). `DATABASE_URL` is a Neon **pooled** connection string and is loaded through `config.databaseUrl` (a `required()` field — the server will not boot without it).

## Twilio testing notes

`TWILIO_ACCOUNT_SID` must start with `AC`. On a Twilio **trial** account, SMS can only be sent to numbers added under Verified Caller IDs (otherwise error `21608`), and message bodies are prefixed with a trial notice.
