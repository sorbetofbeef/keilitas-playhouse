import type { UserModel } from "@/models/user"
import type { ServiceError, ServiceResponse } from "@/types/contracts"
import type { RequestConfig } from "@/lib/fetch/api.server"
import { Endpoint } from "@/lib/api/Endpoint"
import { BackendEndpoints } from "@/types/contracts"
import { createFetchAPI } from "@/lib/fetch/api.server"

const getUserByID = async (
  config: RequestConfig,
): Promise<ServiceResponse<UserModel> | ServiceError> => {
  const api = createFetchAPI<UserModel>()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_BY_ID, {
    values: [...config.pathValues!],
  })
  const res = await api.get(ep, config)
  console.log(res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const updateUser = async (
  data: UpdateUserRequestPayload,
  config: RequestConfig,
): Promise<ServiceResponse<UpdateUserResponse> | ServiceError> => {
  const api = createFetchAPI<UpdateUserResponse, UpdateUserRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await api.put(ep, data, config)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const fetchAuthUser = async (
  config: RequestConfig,
): Promise<ServiceResponse<UserModel> | ServiceError> => {
  const api = createFetchAPI<UserModel>()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await api.get(ep, config)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

export { getUserByID, updateUser, fetchAuthUser }
