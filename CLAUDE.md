# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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

There is no test framework yet. Endpoints are verified manually with `curl` against a running `npm run dev` server.

## Module system

This is **ESM** (`"module": "NodeNext"` in [tsconfig.json](tsconfig.json)). Relative imports must use explicit `.js` extensions even when importing `.ts` files — e.g. `import { config } from "./config.js"`. Omitting the extension will fail at runtime.

## Architecture

A small Express 5 + TypeScript HTTP server. Request flow: [src/index.ts](src/index.ts) (app setup, routers, 404 + error handler) → routers in `src/routes/` → service modules at `src/*.ts`.

Three conventions matter when extending it:

- **Env loading and validation is centralized in [src/config.ts](src/config.ts).** It imports `dotenv/config` and exposes a typed `config` object. The `required()` helper throws at import time if a variable is missing, so the server fails fast on misconfiguration. Add new secrets here rather than reading `process.env` elsewhere, and mirror them in [.env.example](.env.example).

- **The Twilio client in [src/twilio.ts](src/twilio.ts) is constructed lazily** via `getClient()`, not at import. This is deliberate: the Twilio SDK validates the account SID format eagerly (must start with `AC`), so eager construction would crash the whole server at boot when credentials are placeholders/missing. Keep external clients lazy for the same reason.

- **The error handler in [src/index.ts](src/index.ts) maps Twilio errors to HTTP responses** by reading the numeric `status` and `code` that Twilio REST errors carry. Route handlers should validate input and return `400` themselves, then forward everything else via `next(err)` to this central handler.

## Twilio testing notes

`TWILIO_ACCOUNT_SID` must start with `AC`. On a Twilio **trial** account, SMS can only be sent to numbers added under Verified Caller IDs (otherwise error `21608`), and message bodies are prefixed with a trial notice.
