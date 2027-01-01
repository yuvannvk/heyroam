import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { clerkMiddleware } from '@clerk/hono'

const app = new Hono<{ Bindings: CloudflareBindings }>()

app.use(
  '*',
  cors({
    origin: ['http://localhost:3000'],
    allowHeaders: ['Authorization', 'Content-Type'],
    allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']
  })
)

app.use('*', clerkMiddleware())

app.get('/health', (c) => c.json({ ok: true }))

export default app
