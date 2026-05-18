import type { UserModel } from '@/models/user'
import type { APIResponse } from '@/types/contracts'
import type { RequestConfig } from '@/lib/fetch/api.server'
import { Endpoint } from '@/lib/api/Endpoint'
import { BackendEndpoints } from '@/types/contracts'
import { createFetchAPI } from '@/lib/fetch/api.server'

const getUserByID = async (config: RequestConfig) => {
  const api = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_BY_ID, {
    values: [...config.pathValues!],
  })
  const res = await api.get(ep, config)
  console.log(res)
  return (await res.json()) as APIResponse<UserModel>
}

const updateUser = async (formData: FormData, config: RequestConfig) => {
  const data = Object.fromEntries(formData) as UpdateUserRequestPayload
  const api = createFetchAPI<UpdateUserRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await api.put(ep, data, config)
  return (await res.json()) as APIResponse<UpdateUserResponse>
}

const fetchAuthUser = async (config: RequestConfig) => {
  const api = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await api.get(ep, config)
  return (await res.json()) as APIResponse<UserModel>
}

export { getUserByID, updateUser, fetchAuthUser }
