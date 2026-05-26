import type { UserModel } from "@/models/user"
import type {
  APIResponse,
  ServiceError,
  ServiceResponse,
} from "@/types/contracts"
import type { RequestConfig } from "@/lib/fetch/api.server"
import { Endpoint } from "@/lib/api/Endpoint"
import { BackendEndpoints } from "@/types/contracts"
import { createFetchAPI } from "@/lib/fetch/api.server"

const getUserByID = async (
  config: RequestConfig,
): Promise<ServiceResponse<UserModel> | ServiceError> => {
  const api = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_BY_ID, {
    values: [...config.pathValues!],
  })
  const res = await api.get(ep, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<UserModel>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const updateUser = async (
  data: UpdateUserRequestPayload,
  config: RequestConfig,
): Promise<ServiceResponse<UpdateUserResponse> | ServiceError> => {
  const api = createFetchAPI<UpdateUserRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await api.put(ep, data, config)
  const payload = (await res.json()) as APIResponse<UpdateUserResponse>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const fetchAuthUser = async (
  config: RequestConfig,
): Promise<ServiceResponse<UserModel> | ServiceError> => {
  const api = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await api.get(ep, config)
  const payload = (await res.json()) as APIResponse<UserModel>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

export { getUserByID, updateUser, fetchAuthUser }
