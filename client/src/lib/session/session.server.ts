import { getCookie, setCookie } from "@tanstack/react-start/server"
import { AuthorizationError } from "../errors/ErrorResponse"
import { base64ToString } from "../zod/codecs/primitive"
import { Endpoint } from "../api/Endpoint"
import { APIError } from "../errors/server-errors"
import type { AuthModel } from "@/models/auth"
import type { APIResponse } from "@/types/contracts"
import type { TokenPair } from "../fetch/api.server"
import { BackendEndpoints } from "@/types/contracts"

const BASE_URL = "http://api-gateway:8081"

const saveAuthCookie = (auth: AuthModel) => {
  const exp = new Date(auth.refresh_expirey)
  const encodedAuth = base64ToString.encode(JSON.stringify(auth))
  setCookie("auth", encodedAuth, {
    expires: exp,
    maxAge: 3 * 24 * 60 * 60, // 3 days
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    domain: "localhost",
    path: "/",
  })
}

const revokeAuthCookie = () => {
  setCookie("auth", "", {
    expires: new Date(Date.now()),
    maxAge: 0,
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    domain: "localhost",
    path: "/",
  })
}

const getUnsafeAuthCookie = () => {
  const authVal = getCookie("auth")
  if (!authVal) {
    return undefined
  }
  const decodedAuth = base64ToString.decode(authVal)
  const auth = JSON.parse(decodedAuth) as AuthModel
  auth.access_expirey = new Date(auth.access_expirey)
  auth.refresh_expirey = new Date(auth.refresh_expirey)
  return auth
}

const getSafeAuthCookie = () => {
  const auth = getUnsafeAuthCookie()
  if (!auth) {
    throw new AuthorizationError()
  }
  return auth
}

const refreshAccessToken = async (auth: TokenPair) => {
  const { refresh_token } = auth
  const token = { refresh_token }
  const ep = new Endpoint(BackendEndpoints.RENEW_ACCES_TOKEN, {
    baseURL: BASE_URL,
  })
  const [url] = ep.getURL()
  const authRes = await fetch(url, {
    body: JSON.stringify(token),
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  })
  const { data, error } = (await authRes.json()) as APIResponse<AuthModel>
  if (error) {
    throw new APIError(error)
  }

  // Save AuthModel from Response in http-only cookie
  saveAuthCookie(data)

  return {
    ...data,
  }
}

export {
  refreshAccessToken,
  getSafeAuthCookie,
  getUnsafeAuthCookie,
  saveAuthCookie,
  revokeAuthCookie,
}
