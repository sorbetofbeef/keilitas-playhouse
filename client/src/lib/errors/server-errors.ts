import type { ResponseError } from "@/types/contracts"

class APIError extends Error {
  data: string
  status: number
  statusText: string

  constructor({
    data,
    status,
    statusText,
  }: {
    data: string
    status: number
    statusText: string
  }) {
    const message = data
    super(message)
    this.data = message
    this.status = status
    this.statusText = statusText
  }
}

export function handleAPIError(err: ResponseError) {
  return new APIError(err)
}

export { APIError }
