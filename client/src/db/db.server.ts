import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schemas.server'

const conn = process.env.DATABASE_URL
const pool = new Pool({
  connectionString: conn,
})
const db = drizzle({ client: pool, schema })

export { db }
