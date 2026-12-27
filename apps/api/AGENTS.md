# AGENTS.md

A [Hono](https://hono.dev) app on Cloudflare Workers, deployed with [Wrangler](https://developers.cloudflare.com/workers/wrangler/). The Hono app is `src/index.ts` (default export); `wrangler.jsonc` is the source of truth for the Worker config, and Wrangler bundles the TypeScript entrypoint itself — there is no build step.

## Run

The commands below are written for npm. If the project has a `pnpm-lock.yaml`, `yarn.lock`, or `bun.lock`, use that package manager instead.

- `npm install`
- `npm run dev` starts `wrangler dev` on `http://localhost:8787`. It is for humans; do not start it to check your work.
- `npm run build` runs `wrangler deploy --dry-run` to verify the bundle compiles; `npm run deploy` deploys with `wrangler deploy`.

Cloudflare:

- This project uses `wrangler` (stable), not the beta `cf` CLI or `@cloudflare/vite-plugin`. Do not add either back.
- Bindings (KV, D1, R2, vars, secrets) are declared in `wrangler.jsonc`. After changing it, run `npm run typecheck` to regenerate `worker-configuration.d.ts`, and use the generated `CloudflareBindings` type: `new Hono<{ Bindings: CloudflareBindings }>()`. Never write the bindings type by hand.
- Secrets go in `.dev.vars` locally as `NAME=value` (gitignored) and `wrangler secret put NAME` for deployed environments.
- Do not create Cloudflare resources (KV, D1, R2) or set resource IDs unless the user asks; Wrangler can auto-provision them on deploy.
- Static assets (if ever needed) go in `public/` with `"assets": { "directory": "public" }` in `wrangler.jsonc`.

## Hono CLI

Run `npx hono --help` first, and use the CLI instead of a dev server.

## Docs

Fetch https://hono.dev/llms.txt to find the page, then fetch it with the `Accept: text/markdown` header, for example `curl -H "Accept: text/markdown" https://hono.dev/docs/guides/best-practices`.

For Cloudflare (Wrangler config, bindings, Workers APIs), start from https://developers.cloudflare.com/workers/llms.txt; its pages also serve markdown with `Accept: text/markdown`. The Wrangler-specific Hono guide is https://hono.dev/docs/getting-started/cloudflare-workers#using-wrangler.
