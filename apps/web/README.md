# web

Next.js 16 frontend for Roam. See the [root README](../../README.md) for monorepo conventions.

```sh
bun install
bun run dev   # http://localhost:3000
```

- Auth: Clerk (`@clerk/nextjs`) — provider in `app/layout.tsx`, middleware in `proxy.ts`, sign-in/up pages under `app/(auth)/`.
- Theme: `next-themes` toggles `.dark` on `<html>`; design tokens come from `@heyroam/tailwind-config` via `app/globals.css`.
- API calls: use `useApi()` from `lib/api.ts` — it attaches the Clerk session token as a Bearer token to `NEXT_PUBLIC_API_URL` (the Hono worker in `apps/api`).
