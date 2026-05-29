import { createServerFn } from "@tanstack/react-start"
import {
  getSafeAuthCookie,
  getUnsafeAuthCookie,
  revokeAuthCookie,
  saveAuthCookie,
} from "./session.server"
import type { AuthModel } from "@/models/auth"

const getSafeAuthUser = createServerFn({ method: "GET" }).handler(() => {
  return getSafeAuthCookie()
})

const getUnsafeAuthUser = createServerFn({ method: "GET" }).handler(() => {
  return getUnsafeAuthCookie()
})

const clearAuthToken = createServerFn({ method: "POST" }).handler(() => {
  revokeAuthCookie()
})

const setAuthToken = createServerFn({ method: "POST" })
  .inputValidator((data: AuthModel) => data)
  .handler(({ data }) => {
    saveAuthCookie(data)
  })

export { getSafeAuthUser, getUnsafeAuthUser, clearAuthToken, setAuthToken }
