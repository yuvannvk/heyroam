# heyroam

Monorepo for Roam — a travel app with a Next.js frontend and a Hono API on Cloudflare Workers.

## Layout

- `apps/www` — Next.js 16 (App Router) frontend. Clerk auth, Tailwind v4, deployed separately.
- `apps/api` — Hono API on Cloudflare Workers via Wrangler. Clerk JWT verification, CORS for the web app.
- `packages/db` — `@repo/db`, Drizzle ORM schema + Turso (libSQL) migrations for the API database.
- `packages/ui` — `@repo/ui`, the Roam component library (Button, Card, Code). Styled with the shared design tokens.
- `packages/tailwind-config` — `@heyroam/tailwind-config`, the single source of truth for design tokens (Vercel/Geist palette, Allo font, dark mode via `.dark` class) and the shared PostCSS/Tailwind config.
- `packages/typescript-config`, `packages/eslint-config` — shared configs.

## Commands

```sh
bun install
bun run dev        # all apps (turbo)
bun run build      # all apps
bun run lint
bun run check-types
```

Run a single app from its directory, e.g. `cd apps/www && bun run dev` (Next.js on :3000) or `cd apps/api && bun run dev` (wrangler on :8787).

## Conventions

- Design tokens live only in `packages/tailwind-config/shared-styles.css`. Never hardcode colors/fonts in components — use the token utilities (`bg-background`, `text-foreground`, `border-border`, `bg-primary`, etc.).
- Dark mode is class-based: `next-themes` toggles `.dark` on `<html>`.
- API bindings are declared in `apps/api/wrangler.jsonc`; secrets via `.dev.vars` locally and `wrangler secret put` in production. See `apps/api/AGENTS.md`.
