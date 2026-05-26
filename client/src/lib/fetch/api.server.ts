import type { Endpoint } from "../api/Endpoint"

export interface RequestConfig {
  pathValues?: Array<string>
  queryParams?: Array<[string, string]>
  headers?: HeadersInit
  keepAlive?: boolean
  cache?: RequestCache
  withCredentials?: boolean
}

// export function createFetchAPI<TData = undefined>(auth?: AuthModel) {
export function createFetchAPI<TData = undefined>() {
  async function getFn(ep: Endpoint, config: RequestConfig) {
    const req = createRequest(
      ep,
      // auth,
      config,
    )
    // let res = await fetch(req.url, req)
    // if (res.status === 401) {
    //   if (auth) {
    //     const { refresh_token, refresh_expirey } = auth
    //     res = await refetch(req, { refresh_token, refresh_expirey })
    //   }
    // }
    return await fetch(req)
  }

  async function deleteFn(ep: Endpoint, config: RequestConfig) {
    const req = createRequest(
      ep,
      // auth,
      config,
    )
    // let res = await fetch(req.url, req)
    // if (res.status === 401) {
    //   if (auth) {
    //     const { refresh_token, refresh_expirey } = auth
    //     res = await refetch(req, { refresh_token, refresh_expirey })
    //   }
    // }
    // return res
    return await fetch(req)
  }

  async function postFn(ep: Endpoint, payload: TData, config: RequestConfig) {
    const req = createRequest(
      ep,
      // auth,
      // { ...config, withCredentials: auth ? true : false },
      config,
      payload,
    )
    // let res = await fetch(req.url, req)
    // if (res.status === 401) {
    //   if (auth) {
    //     const { refresh_token, refresh_expirey } = auth
    //     res = await refetch(req, { refresh_token, refresh_expirey })
    //   }
    // }
    // return res
    return await fetch(req)
  }

  async function putFn(
    ep: Endpoint,
    payload: Partial<TData>,
    config: RequestConfig,
  ) {
    const req = createRequest(
      ep,
      // auth,
      // { ...config, withCredentials: auth ? true : false },
      config,
      payload,
    )
    // let res = await fetch(req.url, req)
    // if (res.status === 401) {
    //   if (auth) {
    //     const { refresh_token, refresh_expirey } = auth
    //     res = await refetch(req, { refresh_token, refresh_expirey })
    //   }
    // }
    // return res
    return await fetch(req)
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
  // auth?: AuthModel,
  config: RequestConfig,
  payload?: T | Partial<T> | null,
) {
  const [url, method] = ep.getURL()
  const keepalive = config.keepAlive
  const credentials = config.withCredentials ? "include" : undefined
  let headers: HeadersInit = {
    Accept: "application/json",
    "Content-Type": "application/json",
  }

  if (config.headers) {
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

  // if (auth) {
  //   headers = {
  //     ...headers,
  //     Authorization: `Bearer ${auth.access_token}`,
  //   }
  // }

  let body: BodyInit | undefined | null
  if (payload) {
    body = JSON.stringify(payload)
  }
  const req = new Request(url, {
    method,
    headers,
    credentials,
    keepalive,
    body,
  })

  return req
}
