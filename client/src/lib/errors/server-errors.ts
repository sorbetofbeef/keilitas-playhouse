import type { APIResponse, ResponseError } from '@/types/contracts'

class APIError extends Error {
  status: number
  statusText: string
  req?: Request
  res?: Response

  constructor(message: string, res: Response, req?: Request) {
    super(message)
    this.status = res.status
    this.statusText = res.statusText
    this.req = req
    this.res = res
  }
}

export function handleAPIError(err: ResponseError) {
  return new APIError(err.data, err.res, err.req)
}

export { APIError }
