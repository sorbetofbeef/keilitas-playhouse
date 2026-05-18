import { createInsertSchema } from 'drizzle-orm/zod'
import { authUsers } from './schemas.server'

export interface AuthUser {
  user_id: string
  user_email: string
  username: string
  access_token: string
  refresh_token: string
  access_expirey: Date
  refresh_expirey: Date
  online?: boolean
}

export interface ParsedAuthUser {
  user_id: string
  user_email: string
  username: string
  access_token: string
  refresh_token: string
  access_expirey: Date
  refresh_expirey: Date
  online?: boolean
}

export const insertAuthSchema = createInsertSchema(authUsers)
