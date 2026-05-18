import { createServerOnlyFn } from '@tanstack/react-start'
import { Endpoint } from '../api/Endpoint'
import { APIError } from '../errors/server-errors'
import type { APIResponse } from '@/types/contracts'
import type { AuthModel } from '@/models/auth'
import { BackendEndpoints } from '@/types/contracts'
import { updateAuth } from '@/db/repo.server'

const BASE_URL = 'http://api-gateway:8081'

export const refreshAccessToken = createServerOnlyFn(
  async (refreshToken: { refresh_token: string; refresh_expirey: Date }) => {
    const { refresh_token: rToken, refresh_expirey: rExpirey } = refreshToken
    const expirey = rExpirey.getTime() - Date.now()
    const data = { refresh_token: rToken, refresh_expirey: expirey }
    const ep = new Endpoint(BackendEndpoints.RENEW_ACCES_TOKEN, {
      baseURL: BASE_URL,
    })
    const [url] = ep.getURL()
    const authRes = await fetch(url, {
      body: JSON.stringify(data),
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    const { data: auth, error } =
      (await authRes.json()) as APIResponse<AuthModel>
    if (error) {
      throw new APIError(error)
    }
    const {
      user_id,
      refresh_expirey,
      refresh_token,
      access_expirey,
      access_token,
    } = auth
    await updateAuth({
      user_id,
      refresh_expirey,
      refresh_token,
      access_token,
      access_expirey,
    })
    return auth.access_token
  },
)
