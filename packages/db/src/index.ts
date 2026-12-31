import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import type { LibSQLDatabase } from 'drizzle-orm/libsql'
import * as schema from './schema'

export interface DbConfig {
  url: string
  authToken: string
}

export function createDb({ url, authToken }: DbConfig) {
  return drizzle(createClient({ url, authToken }), { schema })
}

export type Db = LibSQLDatabase<typeof schema>
export * from './schema'
