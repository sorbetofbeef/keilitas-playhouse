import type { AuthModel } from '@/models/auth'
import type { UserModel } from '@/models/user'
import type { LoginRequestPayload, RegisterRequestPayload } from './types'
import type { APIResponse } from '@/types/contracts'
import type { RequestConfig } from '@/lib/fetch/api.server'
import { Endpoint } from '@/lib/api/Endpoint'
import { BackendEndpoints } from '@/types/contracts'
import { RegisterValidation } from '@/lib/zod/schemas/auth'
import { clearSession } from '@/lib/session/session'
import { createFetchAPI } from '@/lib/fetch/api.server'

const registerUser = async (payload: FormData, config: RequestConfig) => {
  const values = Object.fromEntries(payload) as RegisterRequestPayload
  const data = RegisterValidation.parse(values)
  const { post } = createFetchAPI<RegisterRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.REGISTER_USER)
  const res = await post(ep, data, config)
  console.log(res)
  return (await res.json()) as APIResponse<AuthModel>
}

const authenticateUser = async (formData: FormData, config: RequestConfig) => {
  const data = Object.fromEntries(formData) as LoginRequestPayload
  const { post } = createFetchAPI<LoginRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.LOGIN_USER)
  const res = await post(ep, data, config)
  console.log('Authenticate User: ', res)
  return (await res.json()) as APIResponse<AuthModel>
}

const deauthenticateUser = async () => {
  await clearSession()
  return
}

const fetchAuthedUser = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_AUTH_USER)
  const res = await get(ep, config)
  return (await res.json()) as APIResponse<UserModel>
}

export { authenticateUser, deauthenticateUser, fetchAuthedUser, registerUser }
