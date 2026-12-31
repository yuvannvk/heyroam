import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { clerkMiddleware, getAuth } from '@clerk/hono'
import { createDb, users } from '@repo/db'
import { eq } from 'drizzle-orm'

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

app.get('/user', async (c) => {
  const { userId } = getAuth(c)
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  const clerk = c.get('clerk')
  const clerkUser = await clerk.users.getUser(userId)
  const email =
    clerkUser.primaryEmailAddress?.emailAddress ??
    clerkUser.emailAddresses[0]?.emailAddress ??
    null

  const db = createDb({
    url: c.env.TURSO_DATABASE_URL,
    authToken: c.env.TURSO_AUTH_TOKEN
  })
  await db
    .insert(users)
    .values({
      id: userId,
      email,
      firstName: clerkUser.firstName,
      lastName: clerkUser.lastName
    })
    .onConflictDoUpdate({
      target: users.id,
      set: {
        email,
        firstName: clerkUser.firstName,
        lastName: clerkUser.lastName,
        updatedAt: new Date()
      }
    })

  const user = await db.query.users.findFirst({
    where: eq(users.id, userId)
  })

  return c.json(user)
})

export default app
