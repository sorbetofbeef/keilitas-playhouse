import { createServerFn } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'
import { parseConfigFromRequest } from '../util/parseConfig'
import type { UserModel } from '@/models/user'
import type { APIResponse } from '@/types/contracts'
import { Endpoint } from '@/lib/api/Endpoint'
import { BackendEndpoints } from '@/types/contracts'
import createFetchFn from '@/lib/api'
import { APIError } from '@/lib/errors/server-errors'

const { api } = createFetchFn()
const getUserByID = async (userID: string) => {
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_BY_ID, {
    values: [userID],
  })
  const res = await api.get(ep)
  const data = (await res.json()) as APIResponse<UserModel>
  return data.data
}

const updateUser = createServerFn({ method: 'GET' })
  .inputValidator((data: UpdateUserRequestPayload) => data)
  .handler(async ({ data }) => {
    const request = getRequest()
    const config = parseConfigFromRequest(request)
    const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
    const res = await api.put(ep, data, config)
    const payload = (await res.json()) as APIResponse<UserModel>
    if (payload.error) {
      const err = payload.error
      throw new APIError(err.data, res, request)
    }
    return payload.data
  })

const fetchAuthUser = createServerFn({ method: 'GET' }).handler(async () => {
  const request = getRequest()
  const config = parseConfigFromRequest(request)
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await api.get(ep, config)
  const payload = (await res.json()) as APIResponse<UserModel>
  if (payload.error) {
    const err = payload.error
    throw new APIError(err.data, res, request)
  }
  return payload.data
})

export { getUserByID, updateUser, fetchAuthUser }
