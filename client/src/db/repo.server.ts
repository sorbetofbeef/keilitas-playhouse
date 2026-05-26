import { eq } from "drizzle-orm"
import { authUsers } from "./schemas.server"
import { parseAuthModel } from "./util.server"
import { db } from "./db.server"
import type { AuthUser } from "./types"
import type { AuthModel } from "@/models/auth"
import { AuthorizationError } from "@/lib/errors/ErrorResponse"

const setAuth = async (data: AuthModel) => {
  console.log(data)
  await db.insert(authUsers).values({
    user_id: data.user_id,
    user_email: data.user_email,
    username: data.username,
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    access_expirey: data.access_expirey,
    refresh_expirey: data.refresh_expirey,
  })
}

const updateUser = async (data: {
  user_id: string
  user_email?: string
  username?: string
}) => {
  const { user_id } = data
  const oldUser = await db
    .select()
    .from(authUsers)
    .where(eq(authUsers.user_id, user_id))
  await db
    .update(authUsers)
    .set({
      user_email: data.user_email ?? oldUser[0].user_email,
      username: data.username ?? oldUser[0].username,
    })
    .where(eq(authUsers.user_id, user_id))
}

const updateAuth = async (data: {
  user_id: string
  access_token: string
  access_expirey: Date
  refresh_token: string
  refresh_expirey: Date
}) => {
  const {
    user_id,
    access_expirey,
    access_token,
    refresh_expirey,
    refresh_token,
  } = data
  await db
    .update(authUsers)
    .set({
      access_token,
      access_expirey,
      refresh_token,
      refresh_expirey,
    })
    .where(eq(authUsers.user_id, user_id))
}

const getAuth = async (data: { user_id: string }) => {
  const { user_id } = data
  const users = await db
    .select()
    .from(authUsers)
    .where(eq(authUsers.user_id, user_id))
  if (!user_id) {
    throw new AuthorizationError()
  }
  return parseAuthModel<AuthUser>(users[0]) as AuthModel
}

const revokeAuth = async (data: { user_id: string }) => {
  const { user_id } = data
  await db.delete(authUsers).where(eq(authUsers.user_id, user_id))
}

export { updateUser, setAuth, getAuth, revokeAuth, updateAuth }
