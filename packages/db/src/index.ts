import { drizzle } from 'drizzle-orm/neon-http'
import * as schema from './schema'

export interface DbConfig {
  connectionString: string
}

export function createDb({ connectionString }: DbConfig) {
  return drizzle(connectionString, { schema })
}

export type Db = ReturnType<typeof createDb>
export * from './schema'
