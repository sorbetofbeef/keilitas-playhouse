import type { AuthModel } from "@/models/auth"
import type { UserModel } from "@/models/user"
import type { LoginRequestPayload, RegisterRequestPayload } from "./types"
import type { ServiceError, ServiceResponse } from "@/types/contracts"
import type { RequestConfig } from "@/lib/fetch/api.server"
import { Endpoint } from "@/lib/api/Endpoint"
import { BackendEndpoints } from "@/types/contracts"
import { clearAuthToken } from "@/lib/session/session.functions"
import { createFetchAPI } from "@/lib/fetch/api.server"

const userRegistration = async (
  data: RegisterRequestPayload,
  config?: RequestConfig,
): Promise<ServiceResponse<AuthModel> | ServiceError> => {
  const { post } = createFetchAPI<AuthModel, RegisterRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.REGISTER_USER)
  const res = await post(ep, data, config)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const userAuthentication = async (
  data: LoginRequestPayload,
  config?: RequestConfig,
): Promise<ServiceResponse<AuthModel> | ServiceError> => {
  const { post } = createFetchAPI<AuthModel, LoginRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.LOGIN_USER)
  const res = await post(ep, data, config)
  console.log("Authenticate User: ", res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const userDeauthentication = async () => {
  await clearAuthToken()
  return
}

const fetchAuthedUser = async (config?: RequestConfig) => {
  const { get } = createFetchAPI<UserModel>()
  const ep = new Endpoint(BackendEndpoints.FETCH_AUTH_USER)
  const res = await get(ep, config)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

export {
  userAuthentication,
  userDeauthentication,
  userRegistration,
  fetchAuthedUser,
}
