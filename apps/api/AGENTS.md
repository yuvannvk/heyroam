# AGENTS.md

A [Hono](https://hono.dev) app on Cloudflare Workers, deployed with [Wrangler](https://developers.cloudflare.com/workers/wrangler/). The Hono app is `src/index.ts` (default export); `wrangler.jsonc` is the source of truth for the Worker config, and Wrangler bundles the TypeScript entrypoint itself — there is no build step.

## Run

The commands below are written for npm. If the project has a `pnpm-lock.yaml`, `yarn.lock`, or `bun.lock`, use that package manager instead.

- `npm install`
- `npm run dev` starts `wrangler dev` on `http://localhost:8787`. It is for humans; do not start it to check your work.
- `npm run build` runs `wrangler deploy --dry-run` to verify the bundle compiles; `npm run deploy` deploys with `wrangler deploy`.

## Toolchain

- This project uses `wrangler` (stable), not the beta `cf` CLI or `@cloudflare/vite-plugin`. Do not add either back.
- Secrets for local development go in `.dev.vars` as `NAME=value` (gitignored) in this directory — the same directory as `wrangler.jsonc`. Do not commit `.dev.vars` or `.env` files.
- Do not create Cloudflare resources (KV, D1, R2) or set resource IDs unless the user asks; Wrangler can auto-provision them on deploy.
- Static assets (if ever needed) go in `public/` with `"assets": { "directory": "public" }` in `wrangler.jsonc`.

## Bindings and configuration

`wrangler.jsonc` is the single source of truth for all bindings and config. Declare every binding there — never hardcode config in source or write binding types by hand.

- **Non-sensitive config** → `"vars"` in `wrangler.jsonc`. Values are committed and appear as literal types in the generated `CloudflareBindings`.
- **Secrets** → declare the name in `"secrets": { "required": [...] }` in `wrangler.jsonc`. The value goes in `.dev.vars` locally and is set with `wrangler secret put NAME` for deployed environments. Never put secret values in `wrangler.jsonc`.
- **Resources** (KV, D1, R2, Queues, etc.) → their dedicated keys in `wrangler.jsonc` (e.g. `kv_namespaces`, `d1_databases`, `r2_buckets`). Resource IDs are optional — Wrangler auto-provisions locally and writes IDs back on deploy.
- **Turso** → `TURSO_DATABASE_URL` is a `vars` entry; `TURSO_AUTH_TOKEN` is in `secrets.required` (local value in `.dev.vars`, production via `wrangler secret put TURSO_AUTH_TOKEN`). Schema and migrations live in `packages/db` (Drizzle ORM + `@libsql/client`, `drizzle/` output). Generate with `bun run db:generate` in `packages/db`; apply with `TURSO_DATABASE_URL=... TURSO_AUTH_TOKEN=... bunx drizzle-kit migrate` from `packages/db`. Query through `createDb({ url, authToken })` from `@repo/db` — never construct the client in route code. `GET /user` upserts the caller's Clerk profile into `users` — that row is the user's default personal account.
- **Environments** → use `["env.<name>"]` blocks for staging/production overrides; `vars` and bindings are non-inheritable and must be repeated per environment.
- After changing `wrangler.jsonc`, run `npm run typecheck` — it regenerates `worker-configuration.d.ts` via `wrangler types`. Use the generated `CloudflareBindings` type everywhere: `new Hono<{ Bindings: CloudflareBindings }>()`. If a binding is missing from the generated type, the config is wrong — fix `wrangler.jsonc`, don't hand-write the type.

## Authentication (Clerk)

Clerk auth is via `@clerk/hono`: `clerkMiddleware()` on all routes, `getAuth(c)` in handlers, `c.get('clerk')` for the Backend API client.

- `CLERK_PUBLISHABLE_KEY` is a `vars` entry in `wrangler.jsonc` — publishable keys are public by design.
- `CLERK_SECRET_KEY` is in `secrets.required`; its local value in `.dev.vars` is copied from `apps/www/.env.local`, and production uses `wrangler secret put CLERK_SECRET_KEY`.
- Both keys appear in the generated `CloudflareBindings` type automatically.
- The web app calls this API cross-origin (`localhost:3000` → `localhost:8787`), so `hono/cors` allows that origin with the `Authorization` header. `apps/www/lib/api.ts` (`useApi()`) attaches the Clerk session token as a Bearer token via `getToken()`. When the API gets a production domain, add it to the CORS origin list.

## Hono CLI

Run `npx hono --help` first, and use the CLI instead of a dev server.

## Docs

Fetch https://hono.dev/llms.txt to find the page, then fetch it with the `Accept: text/markdown` header, for example `curl -H "Accept: text/markdown" https://hono.dev/docs/guides/best-practices`.

For Cloudflare (Wrangler config, bindings, Workers APIs), start from https://developers.cloudflare.com/workers/llms.txt; its pages also serve markdown with `Accept: text/markdown`. The Wrangler-specific Hono guide is https://hono.dev/docs/getting-started/cloudflare-workers#using-wrangler.
