import { createServerFn } from "@tanstack/react-start"
import { fetchAuthUser } from "../user/user.server"
import {
  userAuthentication,
  userDeauthentication,
  userRegistration,
} from "./auth.server"
import type { LoginRequestPayload, RegisterRequestPayload } from "./types"
import { APIError } from "@/lib/errors/server-errors"
import { checkAuthMW } from "@/lib/session/session.middleware"
// import { getUnsafeAuthCookie } from "@/lib/session/session.server"

export const loginUser = createServerFn({ method: "POST" })
  .inputValidator((data: FormData) => {
    return Object.fromEntries(data) as LoginRequestPayload
  })
  .handler(async ({ data }) => {
    const res = await userAuthentication(data, {
      withCredentials: false,
    })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })

export const registerUser = createServerFn({ method: "POST" })
  .inputValidator((data: FormData) => {
    return Object.fromEntries(data) as RegisterRequestPayload
  })
  .handler(async ({ data }) => {
    const res = await userRegistration(data, {
      withCredentials: false,
    })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })

export const logoutUser = createServerFn({ method: "POST" })
  .middleware([checkAuthMW])
  .handler(async () => {
    await userDeauthentication()
  })

export const getAuthUser = createServerFn({ method: "GET" })
  .middleware([checkAuthMW])
  .handler(async () => {
    const res = await fetchAuthUser({
      withCredentials: true,
    })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })
