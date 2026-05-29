import { APIError } from "../errors/server-errors"
import { refreshAccessToken } from "../session/session.server"
import { mergeConfigs } from "./utils"
import type { Endpoint } from "../api/Endpoint"
import type { APIResponse } from "@/types/contracts"
import type { AuthModel } from "@/models/auth"

export interface TokenPair {
  access_token: string
  access_expirey: Date
  refresh_token: string
  refresh_expirey: Date
}
export interface RequestProps {
  headers: HeadersInit
  keepAlive: boolean
  withCredentials: boolean
  cache: RequestCache
  pathValues: Array<string>
  queryParams: Array<[string, string]>
}

export interface RequestConfig {
  [k: string]: HeadersInit | boolean | RequestCache | TokenPair | undefined
  headers: HeadersInit
  keepAlive: boolean
  withCredentials: boolean
  cache: RequestCache
  tokens?: TokenPair
}

export class CustomResponse<T> extends Response {
  data: T
  error?: APIError
  status: number
  statusText: string
  response: Response
  request: Request
  constructor(data: APIResponse<T>, res: Response, req: Request) {
    super(res.body, res)
    this.response = new Response(res.body, res)
    this.data = data.data
    this.request = new Request(req)
    this.statusText = res.statusText
    this.status = res.status
    if (data.error) {
      this.error = new APIError(data.error)
    }
  }
}

type Origin = string

interface CustomRequestInit extends RequestInit {
  preconnect: Origin | Array<Origin>
  tokens?: TokenPair
}

type FetchFN = <T = unknown>(
  input: string | URL | globalThis.Request,
  init?: CustomRequestInit,
) => Promise<CustomResponse<T>>

const fn: FetchFN = async <T = unknown>(
  input: string | URL | globalThis.Request,
  init?: CustomRequestInit,
): Promise<CustomResponse<T>> => {
  // Check if we are running in the browser and if preconnect was provided
  if (typeof window !== "undefined" && init?.preconnect) {
    const origins =
      Array.isArray(init.preconnect) ? init.preconnect : [init.preconnect]

    origins.forEach((origin) => {
      const link = document.createElement("link")
      link.rel = "preconnect"
      link.href = origin
      document.head.appendChild(link)
    })
  }

  // Destructure custom options so they don't cause an error in native fetch
  if (init) {
    delete (init as any).preconnect
  }
  const auth = init?.tokens
  if (init?.tokens) {
    delete (init as any).tokens
  }
  const r = new Request(input, init)
  if (auth) {
    if (Date.now() >= auth.access_expirey.getTime()) {
      const newAuth = await refreshAccessToken(auth)
      r.headers.delete("Authorization")
      r.headers.append("Authorization", `Bearer ${newAuth.access_token}`)
    } else {
      r.headers.append("Authorization", `Bearer ${auth.access_token}`)
    }
  }
  const w = await fetch(r)
  const data = (await w.json()) as APIResponse<T>
  const res = new CustomResponse<T>(data, w, r)
  return res
}

export function createFetchAPI<TRes = unknown, TData = undefined>(
  auth?: AuthModel,
) {
  const defaultHeaders = {
    "Content-Type": "application/json",
    Accept: "application/json",
  }

  const defaultConfig: RequestConfig = {
    cache: "default",
    keepAlive: false,
    withCredentials: false,
    pathValues: [],
    queryParams: [],
    headers: { ...defaultHeaders },
    tokens:
      auth ?
        {
          access_token: auth.access_token,
          access_expirey: auth.access_expirey,
          refresh_token: auth.refresh_token,
          refresh_expirey: auth.refresh_expirey,
        }
      : undefined,
  }

  async function getFn(ep: Endpoint, config?: Partial<RequestProps>) {
    const [url, init] = createRequest(ep, mergeConfigs(defaultConfig, config))
    return await fn<TRes>(url, init)
  }

  async function deleteFn(ep: Endpoint, config?: Partial<RequestProps>) {
    const [url, init] = createRequest(ep, mergeConfigs(defaultConfig, config))
    return await fn<TRes>(url, init)
  }

  async function postFn(
    ep: Endpoint,
    payload: TData,
    config?: Partial<RequestProps>,
  ) {
    const [url, init] = createRequest(
      ep,
      mergeConfigs(defaultConfig, config),
      payload,
    )
    return await fn<TRes>(url, init)
  }

  async function putFn(
    ep: Endpoint,
    payload: TData,
    config?: Partial<RequestProps>,
  ) {
    const [url, init] = createRequest(
      ep,
      mergeConfigs(defaultConfig, config),
      payload,
    )
    return await fn<TRes>(url, init)
  }

  return {
    get: getFn,
    del: deleteFn,
    post: postFn,
    put: putFn,
  }
}

export function createRequest<T = undefined>(
  ep: Endpoint,
  config?: RequestConfig,
  payload?: T | Partial<T> | null,
): [URL, CustomRequestInit] {
  const [url, method] = ep.getURL()
  const keepalive = config?.keepAlive
  const credentials = config?.withCredentials ? "include" : undefined
  let headers: HeadersInit = {
    Accept: "application/json",
    "Content-Type": "application/json",
  }

  if (config?.headers) {
    if (config.headers instanceof Headers) {
      headers = {
        ...headers,
        ...Object.fromEntries(config.headers),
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

  const init: CustomRequestInit = {
    preconnect: [],
    method,
    headers,
    credentials,
    keepalive,
    body,
    tokens: config?.tokens,
  }

  return [url, init]
}
