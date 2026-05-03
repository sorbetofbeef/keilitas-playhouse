import { createServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'
import { AuthUserValidation } from '../zod/schemas/auth'
import { db } from './init'
import { authUsers } from './schemas'
import type { AuthUser } from './schemas'
import type { AuthModel, UpdateAuthFromUser } from '@/models/auth'
import type { UserModel } from '@/models/user'

interface Repo {
  setAuthUser: (user: AuthModel) => Promise<void>
  resetAuthUser: (user: AuthModel) => Promise<void>
  updateAuthUser: (user: UserModel) => Promise<void>
  revokeAuthUser: (userID: string) => Promise<void>
  getAuthUser: (userID: string) => Promise<AuthUser>
}

const reset = createServerFn({ method: 'POST' })
  .inputValidator((data: AuthModel) => AuthUserValidation.parse(data))
  .handler(async ({ data }) => {
    await db
      .update(authUsers)
      .set({ ...data })
      .where(eq(authUsers.user_id, data.user_id))
  })

const set = createServerFn({ method: 'POST' })
  .inputValidator((data: AuthModel) => AuthUserValidation.parse(data))
  .handler(async ({ data }) => {
    await db.insert(authUsers).values(data)
  })

const update = createServerFn({ method: 'POST' })
  .inputValidator((data: UpdateAuthFromUser) => data)
  .handler(async ({ data }) => {
    const oldUser = await db
      .select()
      .from(authUsers)
      .where(eq(authUsers.user_id, data.user_id))
    await db
      .update(authUsers)
      .set({
        user_email: data.user_email ?? oldUser[0].user_email,
        username: data.username ?? oldUser[0].username,
      })
      .where(eq(authUsers.user_id, data.user_id))
  })

const get = createServerFn().handler(async () => {
  const userID = session.getUserID()
  const users = await db
    .select()
    .from(authUsers)
    .where(eq(authUsers.user_id, data.user_id))
  return users[0]
})

const revoke = createServerFn({ method: 'POST' })
  .inputValidator((data: { user_id: string }) => AuthUserValidation.parse(data))
  .handler(async ({ data }) => {
    await db.delete(authUsers).where(eq(authUsers.user_id, data.user_id))
  })

export function createAuthClient() {
  const AuthClient: Repo = {
    async setAuthUser(data: AuthModel) {
      await set({ data })
    },
    async updateAuthUser(data: UserModel) {
      await update({
        data: {
          user_id: data.id!,
          username: data.username,
          user_email: data.email,
        },
      })
    },
    async revokeAuthUser(userID) {
      await revoke({ data: { user_id: userID } })
    },
    async getAuthUser(userID) {
      return await get({ data: { user_id: userID } })
    },
    async resetAuthUser(data: AuthModel) {
      await reset({ data })
    },
  }
  return AuthClient
}
