import type { AuthUser } from "./types"
import type { AuthModel } from "@/models/auth"
import type { UserModel } from "@/models/user"

interface UpdateAuth {
  user_id: string
  user_email: string | undefined
  username: string | undefined
}

function parseAuthModel<T extends AuthUser | Partial<UserModel>>(
  user: T,
): AuthModel | UpdateAuth | undefined {
  if (typeof user !== "object") {
    return
  }
  if ("user_id" in user) {
    const u = user as AuthUser
    const auth = {
      user_id: u.user_id,
      username: u.username,
      user_email: u.user_email,
      access_token: u.access_token,
      refresh_token: u.refresh_token,
      access_expirey: u.access_expirey,
      refresh_expirey: u.refresh_expirey,
    }
    return auth
  } else {
    const auth = {
      user_id: user.id!,
      username: user.username,
      user_email: user.email,
    }
    return auth
  }
}

export { parseAuthModel }
