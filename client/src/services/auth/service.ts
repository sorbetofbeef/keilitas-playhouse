import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'
import type { AuthModel } from '@/models/auth'
import type { UserModel } from '@/models/user'
import type { LoginRequestPayload, RegisterRequestPayload } from './types'
import type { APIResponse } from '@/types/contracts'
import { Endpoint } from '@/lib/api/Endpoint'
import { BackendEndpoints } from '@/types/contracts'
import { RegisterValidation } from '@/lib/zod/schemas/auth'
import createFetchFn from '@/lib/api'
import { APIError } from '@/lib/errors/server-errors'

const registerUser = createServerFn({ method: 'POST' })
  .inputValidator((payload: RegisterRequestPayload) => {
    const data = RegisterValidation.parse(payload)
    return data
  })
  .handler(async ({ data }) => {
    const { api } = createFetchFn()
    const ep = new Endpoint(BackendEndpoints.REGISTER_USER)
    const res = await api.post<RegisterRequestPayload>(ep, data)
    const payload = (await res.json()) as APIResponse<AuthModel>
    if (payload.error) {
      const err = payload.error
      throw new APIError(err.data, res)
    }
    return payload.data
  })

const authenticateUser = createServerFn({ method: 'POST' })
  .inputValidator((payload: LoginRequestPayload) => {
    return payload
  })
  .handler(async ({ data }) => {
    const { api } = createFetchFn()
    const ep = new Endpoint(BackendEndpoints.LOGIN_USER)
    const res = await api.post<LoginRequestPayload>(ep, data)
    const payload = (await res.json()) as APIResponse<AuthModel>
    if (payload.error) {
      const err = payload.error
      throw new APIError(err.data, res)
    }
    return payload.data
  })

const deauthenticateUser = createServerFn({ method: 'POST' }).handler(
  async () => {
    const { api } = createFetchFn()
    const headers = getRequestHeaders()
    const ep = new Endpoint(BackendEndpoints.LOGOUT_USER)
    const res = await api.post<{}>(ep, {}, { headers, withCredentials: true })
    console.log(res)
    const payload = (await res.json()) as APIResponse<{ id: string }>
    if (payload.error) {
      const err = payload.error
      throw new APIError(err.data, res)
    }
    return payload.data
  },
)

const fetchAuthedUser = createServerFn({ method: 'GET' }).handler(async () => {
  const { api } = createFetchFn()
  const headers = getRequestHeaders()
  const ep = new Endpoint(BackendEndpoints.FETCH_AUTH_USER)
  const res = await api.get(ep, { headers, withCredentials: true })
  const payload = (await res.json()) as APIResponse<UserModel>
  if (payload.error) {
    const err = payload.error
    throw new APIError(err.data, res)
  }
  return payload.data
})

const renewAuth = createServerFn({ method: 'POST' }).handler(async () => {
  const ep = new Endpoint(BackendEndpoints.RENEW_ACCES_TOKEN)
  const [url] = ep.getURL()
  const res = await fetch(url, {
    body: JSON.stringify({}),
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  console.log(res)
  const data = (await res.json()) as APIResponse<AuthModel>
  if (data.error) {
    const err = data.error
    throw new APIError(err.data, res)
  }
  return data.data
})

export {
  renewAuth,
  authenticateUser,
  deauthenticateUser,
  fetchAuthedUser,
  registerUser,
}
