import type { AuthModel, UserRole } from "@/models/auth"
import type { UserModel } from "@/models/user"

const userSkeleton: AuthModel = {
  user_id: "",
  user_email: "",
  username: "",
  user_role: "user" as UserRole,
  access_token: undefined,
  access_expiry: undefined,
}

export type AuthActions =
  | { type: "update"; payload: Partial<AuthModel | UserModel> }
  | { type: "login"; payload: AuthModel }
  | { type: "logout"; payload: { id: string } }
  | { type: "renew"; payload: AuthModel }

function authReducer(auth: AuthModel, action: AuthActions) {
  let auth_status = { logged_in: false, auth_timestamp: 0 }
  const statusStr = localStorage.getItem("auth_status")
  if (statusStr) {
    auth_status = {
      ...auth_status,
      ...(JSON.parse(statusStr) as {
        logged_in: boolean
        auth_timestamp: number
      }),
    }
  }
  switch (action.type) {
    case "update": {
      const { payload } = action
      let user = userSkeleton
      if ("id" in payload) {
        const newUser = payload as UserModel
        if (newUser.id) {
          user = {
            user_id: newUser.id,
            user_email: newUser.email,
            username: newUser.username,
            user_role: auth.user_role,
            access_token: auth.access_token,
            access_expiry: auth.access_expiry,
          }
        }
      }
      if ("user_id" in payload) {
        const newUser = payload as AuthModel
        user = { ...newUser }
      }

      auth_status = { logged_in: true, auth_timestamp: Date.now() }
      localStorage.setItem("auth_status", JSON.stringify(auth_status))
      return {
        user_id: user.user_id,
        user_email: user.user_email,
        username: user.username,
        user_role: user.user_role,
        access_token: user.access_token,
        access_expiry: user.access_expiry,
      }
    }
    case "login": {
      const { payload } = action
      auth_status = { logged_in: true, auth_timestamp: Date.now() }
      localStorage.setItem("auth_status", JSON.stringify(auth_status))
      return {
        user_id: payload.user_id,
        user_email: payload.user_email,
        username: payload.username,
        user_role: payload.user_role,
        access_token: payload.access_token,
        access_expiry: payload.access_expiry,
      }
    }
    case "logout": {
      auth_status = { logged_in: false, auth_timestamp: 0 }
      localStorage.removeItem("auth_status")
      return { ...userSkeleton }
    }
    case "renew": {
      const { payload } = action
      auth_status = { logged_in: true, auth_timestamp: Date.now() }
      localStorage.setItem("auth_status", JSON.stringify(auth_status))
      return {
        user_id: payload.user_id,
        user_email: payload.user_email,
        username: payload.username,
        user_role: payload.user_role,
        access_token: payload.access_token,
        access_expiry: payload.access_expiry,
      }
    }
    default: {
      const exhaustiveCheck: never = action
      console.log("Unknown type: ", exhaustiveCheck)
      return auth
    }
  }
}

export { authReducer, userSkeleton }
