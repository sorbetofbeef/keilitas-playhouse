import type { RequestConfig } from '@/lib/fetch/api.server'

export function parseConfigFromRequest(
  r: Request,
  withCredentials?: boolean,
): RequestConfig {
  const { cache, headers, keepalive } = r
  const h = Object.fromEntries(headers)
  return {
    cache,
    headers: h,
    keepAlive: keepalive,
    withCredentials,
  } satisfies RequestConfig
}
