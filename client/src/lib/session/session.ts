import {
  createMiddleware,
  createServerFn,
  createServerOnlyFn,
} from "@tanstack/react-start"
import { redirect } from "@tanstack/react-router"
import { getAuth, revokeAuth, setAuth, updateAuth } from "../../db/repo.server"
import { refreshAccessToken } from "../fetch/refresh-auth.server"
import { AuthorizationError } from "../errors/ErrorResponse"
import { authSession } from "./session.server"
import type { AuthModel } from "@/models/auth"
import type { CustomFetch } from "@tanstack/react-start"

export const getAuthSessionMW = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    let auth
    const session = await authSession()
    if (!session.data.user_id) {
      auth = undefined
    } else {
      const userID = session.data.user_id
      auth = await getAuth({ user_id: userID })
    }
    const result = await next({
      context: { auth },
      sendContext: { auth },
    })
    return result
  },
)

export const createAuthMW = createServerOnlyFn(() => {
  let auth: AuthModel | undefined
  getAuthSession()
    .then((a) => {
      auth = a
    })
    .catch((err) => console.error(err))
  return createMiddleware({ type: "function" })
    .client(({ next }) => {
      const fetchInterceptor: CustomFetch = async (input, init) => {
        let headers: HeadersInit = {
          "Content-Type": "appplication/json",
        }

        if (auth) {
          const {
            access_token,
            access_expirey,
            refresh_token,
            refresh_expirey,
          } = auth

          headers = {
            ...headers,
            Authorization: `Bearer ${access_token}`,
          }

          if (Date.now() >= access_expirey.getTime()) {
            const { access_token: newToken } = await refreshAccessToken({
              refresh_token,
              refresh_expirey,
            })
            headers.Authorization = `Bearer ${newToken}`
          }
        }
        return fetch(input, {
          ...init,
          credentials: auth ? "include" : undefined,
          headers: { ...init?.headers, ...headers },
        })
      }
      fetchInterceptor.preconnect = fetch.preconnect
      return next({ fetch: fetchInterceptor, sendContext: { auth } })
    })
    .server(({ next, context }) => {
      return next({ context })
    })
})

export const getAuthSession = createServerFn({ method: "GET" })
  .middleware([getAuthSessionMW])
  .handler(({ context }) => {
    return context.auth
  })

export const createAuthHeaderMW = (auth?: AuthModel) => {
  let headers: { Authorization: string } | undefined
  if (!auth) {
    headers = undefined
  } else {
    headers = {
      Authorization: `Bearer ${auth.access_token}`,
    }
  }
  return createMiddleware({ type: "function" })
    .client(async ({ next }) => {
      if (!auth) {
        throw redirect({ to: "/auth/login" })
      }
      const result = await next({
        context: { auth },
        sendContext: { auth },
        headers,
      })
      return result
    })
    .server(async ({ next, context }) => {
      const result = await next({ context, sendContext: context })
      return result
    })
}

export const clearSession = createServerFn({ method: "POST" })
  .middleware([getAuthSessionMW])
  .handler(async ({ context }) => {
    if (!context.auth) throw redirect({ to: "/auth/login", throw: true })
    const session = await authSession()
    await session.clear()
    await revokeAuth({ user_id: context.auth.user_id })
  })

export const setSessionUser = createServerFn({ method: "POST" })
  .inputValidator((data: AuthModel) => data)
  .handler(async ({ data }) => {
    let session = await authSession()
    console.log("From setSessionUser: ", session.data.user_id)
    session = await session.update({
      user_id: data.user_id,
    })
    console.log("From setSessionUser: ", session.data.user_id)
    await setAuth(data)
  })

export const updateSessionUser = createServerFn({ method: "POST" })
  .inputValidator((data: AuthModel) => data)
  .handler(async ({ data }) => {
    const {
      user_id,
      refresh_expirey,
      refresh_token,
      access_expirey,
      access_token,
    } = data
    await updateAuth({
      user_id,
      refresh_expirey,
      refresh_token,
      access_token,
      access_expirey,
    })
  })
