<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

# UI conventions

- **Reusable components live in `packages/ui` (`@repo/ui`)**, one file per component under `src/`, exported via the `"./*"` map (e.g. `@repo/ui/button`). Apps consume them; they do not re-implement primitives.
- **Build reusable components with ui-sdk** (`@ui-sdk/react` + `@ui-sdk/core`, installed in `packages/ui`). ui-sdk ships unstyled behavior/ARIA primitives — wrap them with our Tailwind classes in `packages/ui`. Before using or extending one, read `node_modules/@ui-sdk/react/docs/llms.txt` and the relevant `docs/components/*.md` page; the docs ship with the installed version.
- **Styling lives in `packages/tailwind-config/shared-styles.css`** — the single source of design tokens (colors, radius, fonts) and `@theme` mappings, imported by both `packages/ui` and `apps/www`. Add new tokens/variants there, not per-app.
- Apps may compose page-specific layout from `@repo/ui` parts, but generic primitives (inputs, buttons, fields, OTP inputs, cards) belong in `packages/ui`.
- **Follow React/Next.js best practices every time** you write or review React code (components, hooks, data fetching, rendering). The `vercel-react-best-practices` skill encodes them — invoke it before writing React/TSX and apply its rules (no waterfalls, bundle-size awareness, re-render optimization, etc.).
