import { boolean, pgSchema, varchar } from 'drizzle-orm/pg-core'
import { createInsertSchema } from 'drizzle-orm/zod'

export const authSchema = pgSchema('auth')

const userRoleEnum = authSchema.enum('role', [
  'user',
  'creator',
  'guest',
  'admin',
])

export const authUsers = authSchema.table('auth_users', {
  user_id: varchar({ length: 20 }).primaryKey().unique(),
  user_email: varchar({ length: 255 }).notNull().unique(),
  username: varchar({ length: 255 }).notNull(),
  online: boolean().notNull().default(true),
  user_role: userRoleEnum(),
  access_token: varchar({ length: 255 }).notNull(),
  access_expirey: varchar({ length: 255 }).notNull(),
})

export interface AuthUser {
  user_id: string
  user_email: string
  username: string
  online?: boolean
  user_role?: 'user' | 'creator' | 'guest' | 'admin' | null
  access_token: string
  access_expirey: string
}

export interface ParsedAuthUser {
  user_id: string
  user_email: string
  username: string
  online?: boolean
  user_role?: 'user' | 'creator' | 'guest' | 'admin' | null
  access_token: string
  access_expirey: string
}

export const insertAuthSchema = createInsertSchema(authUsers)

const authUser = {
  user_id: 'fjlsaj',
  user_email: 'c@d.com',
  username: 'flkajlk',
  online: true,
  user_role: 'user',
  access_token: 'jljlkdfa',
  access_expirey: 'safjs',
}
const parsed: ParsedAuthUser = insertAuthSchema.parse(authUser)
