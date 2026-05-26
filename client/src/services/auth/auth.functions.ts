import { createServerFn } from "@tanstack/react-start"
import { getRequestHeaders } from "@tanstack/react-start/server"
import { fetchAuthUser } from "../user/user.server"
import {
  userAuthentication,
  userDeauthentication,
  userRegistration,
} from "./auth.server"
import type { LoginRequestPayload, RegisterRequestPayload } from "./types"
import { APIError } from "@/lib/errors/server-errors"
import { createAuthMW } from "@/lib/session/session"

export const loginUser = createServerFn({ method: "POST" })
  .inputValidator((data: FormData) => {
    return Object.fromEntries(data) as LoginRequestPayload
  })
  // .middleware([createAuthMW()])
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
  // .middleware([createAuthMW()])
  .handler(async ({ data }) => {
    const res = await userRegistration(data, {
      withCredentials: false,
    })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })

export const logoutUser = createServerFn({ method: "POST" }).handler(
  async () => {
    await userDeauthentication()
  },
)

export const getAuthUser = createServerFn({ method: "GET" })
  .middleware([createAuthMW()])
  .handler(async () => {
    const headers = getRequestHeaders()
    const res = await fetchAuthUser({ headers })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })
