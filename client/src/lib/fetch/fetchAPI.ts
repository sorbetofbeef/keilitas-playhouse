import { renewAuth } from '@/services/auth/service'
import type { Endpoint } from '../api/Endpoint'
import { createAuthClient } from '../db/repo'
import { AuthModel } from '@/models/auth'

const BASE_URL = 'http://api-gateway:8081'

export interface RequestConfig {
  headers?: Record<string, string> | Headers
  keepAlive?: boolean
  cache?: RequestCache
  withCredentials?: boolean
}

async function handleUnauthorized(
  w: Response,
  r: Request,
  resetAuthUser: (user: AuthModel) => Promise<void>,
) {
  if (w.status === 401) {
    const auth = await renewAuth()
    r.headers.set('Authorization', `Bearer ${auth.access_token}`)
    await resetAuthUser(auth)
    const res = await fetch(r)
    return res
  } else {
    return w
  }
}

export default function fetchAPI() {
  const { getAuthUser, resetAuthUser } = createAuthClient()

  const api = {
    async get(ep: Endpoint, config?: RequestConfig) {
      const auth = await getAuthUser(userID)
      const req = parseConfig(ep, config)
      let res = await fetch(req.url, req)
      res = await handleUnauthorized(res, req, resetAuthUser)
      return res
    },
    async delete(ep: Endpoint, config?: RequestConfig) {
      const auth = await getAuthUser(userID)
      const req = parseConfig(ep, config)
      console.log(req)
      let res = await fetch(req.url, req)
      res = await handleUnauthorized(res, req, resetAuthUser)
      return res
    },
    async post<TData>(ep: Endpoint, payload: TData, config?: RequestConfig) {
      const auth = await getAuthUser(userID)
      const req = parseConfig(ep, config, payload)
      console.log(req)
      let res = await fetch(req.url, req)
      res = await handleUnauthorized(res, req, resetAuthUser)
      return res
    },
    async put<TData>(
      ep: Endpoint,
      payload: Partial<TData>,
      config?: RequestConfig,
    ) {
      const auth = await getAuthUser(userID)
      const req = parseConfig(ep, config, payload)
      console.log(req)
      let res = await fetch(req.url, req)
      res = await handleUnauthorized(res, req, resetAuthUser)
      return res
    },
  }

  return {
    api,
  }
}

export function parseConfig<T = undefined>(
  ep: Endpoint,
  config?: RequestConfig,
  payload?: T | Partial<T> | null,
) {
  const [path, method] = ep.getURL()
  const url = new URL(path, BASE_URL)
  const keepalive = config?.keepAlive
  const credentials = config?.withCredentials ? 'include' : undefined
  let headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  }

  if (config?.headers) {
    if (config.headers instanceof Headers) {
      const hdrs = Object.fromEntries(config.headers)
      headers = {
        ...headers,
        ...hdrs,
      }
    } else {
      headers = {
        ...headers,
        ...config.headers,
      }
    }
  }

  let body: BodyInit | undefined | null
  if (payload) {
    body = JSON.stringify(payload)
  }
  const req = new Request(url.href, {
    method,
    headers,
    credentials,
    keepalive,
    body,
  })
  console.log(req)

  return req
}
