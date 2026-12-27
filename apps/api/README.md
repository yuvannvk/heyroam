```txt
npm install
npm run dev
```

```txt
npm run deploy
```

Bindings are declared in `wrangler.jsonc`. To generate the `CloudflareBindings` type from it, run:

```txt
npm run typecheck
```

Then pass it as the generic when instantiating `Hono`:

```ts
// src/index.ts
const app = new Hono<{ Bindings: CloudflareBindings }>()
```
