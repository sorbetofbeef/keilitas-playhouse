import { createMiddleware } from "@tanstack/react-start"
import { AuthorizationError } from "../errors/ErrorResponse"
import { getSafeAuthCookie, getUnsafeAuthCookie } from "./session.server"

const authorizationMW = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    const auth = getUnsafeAuthCookie()
    if (!auth) {
      throw new AuthorizationError()
    }
    return await next({ context: { auth } })
  },
)

const getUnsafeAuthUserMW = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    const auth = getUnsafeAuthCookie()
    return await next({ context: { auth } })
  },
)

const getSafeAuthUserMW = createMiddleware({ type: "function" }).server(
  async ({ next }) => {
    const auth = getSafeAuthCookie()
    const result = await next({ context: { auth } })
    return result
  },
)

export { authorizationMW, getSafeAuthUserMW, getUnsafeAuthUserMW }
