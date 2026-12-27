import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { clerkMiddleware, getAuth } from '@clerk/hono'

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

app.get('/', (c) => c.json({ ok: true }))

app.get('/protected', (c) => {
  const { userId } = getAuth(c)
  return userId ? c.json({ userId }) : c.json({ error: 'Unauthorized' }, 401)
})

app.get('/user', async (c) => {
  const { userId } = getAuth(c)
  if (!userId) return c.json({ error: 'Unauthorized' }, 401)

  const user = await c.get('clerk').users.getUser(userId)
  return c.json({
    id: user.id,
    email: user.primaryEmailAddress?.emailAddress ?? null
  })
})

export default app
