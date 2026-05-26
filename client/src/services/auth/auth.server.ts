import type { AuthModel } from "@/models/auth"
import type { UserModel } from "@/models/user"
import type { LoginRequestPayload, RegisterRequestPayload } from "./types"
import type {
  APIResponse,
  ServiceError,
  ServiceResponse,
} from "@/types/contracts"
import type { RequestConfig } from "@/lib/fetch/api.server"
import { Endpoint } from "@/lib/api/Endpoint"
import { BackendEndpoints } from "@/types/contracts"
import { clearSession } from "@/lib/session/session"
import { createFetchAPI } from "@/lib/fetch/api.server"

const userRegistration = async (
  data: RegisterRequestPayload,
  config: RequestConfig,
): Promise<ServiceResponse<AuthModel> | ServiceError> => {
  const { post } = createFetchAPI<RegisterRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.REGISTER_USER)
  const res = await post(ep, data, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<AuthModel>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const userAuthentication = async (
  data: LoginRequestPayload,
  config: RequestConfig,
): Promise<ServiceResponse<AuthModel> | ServiceError> => {
  const { post } = createFetchAPI<LoginRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.LOGIN_USER)
  const res = await post(ep, data, config)
  console.log("Authenticate User: ", res)
  const payload = (await res.json()) as APIResponse<AuthModel>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const userDeauthentication = async () => {
  await clearSession()
  return
}

const fetchAuthedUser = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_AUTH_USER)
  const res = await get(ep, config)
  const payload = (await res.json()) as APIResponse<UserModel>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

export {
  userAuthentication,
  userDeauthentication,
  userRegistration,
  fetchAuthedUser,
}
