import { boolean, pgTable, timestamp, varchar } from 'drizzle-orm/pg-core'

export const authUsers = pgTable('auth_users', {
  user_id: varchar({ length: 30 }).primaryKey(),
  user_email: varchar({ length: 50 }).notNull().unique(),
  username: varchar({ length: 20 }).notNull(),
  access_token: varchar({ length: 500 }).notNull(),
  refresh_token: varchar({ length: 500 }).notNull(),
  access_expirey: timestamp().notNull(),
  refresh_expirey: timestamp().notNull(),
  online: boolean().notNull().default(true),
})
