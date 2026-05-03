import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'
import type { ImageModel } from '@/models/image'
import type {
  DeleteImageRequestPayload,
  DeleteImageResponse,
  UpdateImageRequestPayload,
  UpdateImageResponse,
  UploadImageRequestPayload,
  UploadImageResponse,
} from './types'
import type { APIResponse } from '@/types/contracts'
import { Endpoint } from '@/lib/api/Endpoint'
import { BackendEndpoints } from '@/types/contracts'
import createFetchFn from '@/lib/api'
import { APIError } from '@/lib/errors/server-errors'

const fetchImage = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const { api } = createFetchFn()
    const { id } = data
    const ep = new Endpoint(BackendEndpoints.FETCH_IMAGE_BY_ID, {
      values: [id],
    })
    const res = await api.get(ep)
    const payload = (await res.json()) as APIResponse<ImageModel>
    if (payload.error) {
      const err = payload.error
      throw new APIError(err.data, res)
    }
    return payload.data
  })

const fetchImages = createServerFn({ method: 'GET' }).handler(async () => {
  const { api } = createFetchFn()
  const ep = new Endpoint(BackendEndpoints.FETCH_IMAGES)
  const res = await api.get(ep)
  const payload = (await res.json()) as APIResponse<Array<ImageModel>>
  if (payload.error) {
    const err = payload.error
    throw new APIError(err.data, res)
  }
  return payload.data
})

const fetchAuthUserImages = createServerFn({ method: 'GET' }).handler(
  async () => {
    const { api } = createFetchFn()
    const headers = getRequestHeaders()
    const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
    const res = await api.get(ep, { headers, withCredentials: true })
    const payload = (await res.json()) as APIResponse<Array<ImageModel>>
    if (payload.error) {
      const err = payload.error
      throw new APIError(err.data, res)
    }
    return payload.data
  },
)

const updateImage = createServerFn({ method: 'POST' })
  .inputValidator((payload: UpdateImageRequestPayload) => {
    return payload
  })
  .handler(async ({ data }) => {
    const { api } = createFetchFn()
    const headers = getRequestHeaders()
    const ep = new Endpoint(BackendEndpoints.UPDATE_IMAGE_CONTENT, {
      values: [data.id],
    })
    const res = await api.put<UpdateImageRequestPayload>(ep, data, {
      headers,
      withCredentials: true,
    })
    const payload = (await res.json()) as APIResponse<UpdateImageResponse>
    if (payload.error) {
      const err = payload.error
      throw new APIError(err.data, res)
    }
    return payload.data
  })

const deleteImage = createServerFn({ method: 'POST' })
  .inputValidator((data: DeleteImageRequestPayload) => data)
  .handler(async ({ data }) => {
    const { api } = createFetchFn()
    const headers = getRequestHeaders()
    const ep = new Endpoint(BackendEndpoints.DELETE_IMAGE_CONTENT, {
      values: [data.id],
    })
    const res = await api.delete(ep, { headers, withCredentials: true })
    const payload = (await res.json()) as APIResponse<DeleteImageResponse>
    if (payload.error) {
      const err = payload.error
      throw new APIError(err.data, res)
    }
    return payload.data
  })

const createImage = createServerFn({ method: 'POST' })
  .inputValidator((payload: UploadImageRequestPayload) => payload)
  .handler(async ({ data }) => {
    const { api } = createFetchFn()
    const headers = getRequestHeaders()
    const ep = new Endpoint(BackendEndpoints.UPLOAD_IMAGE_CONTENT, {
      queries: [['orientation', 'portrait']],
    })
    const res = await api.post<UploadImageRequestPayload>(ep, data, {
      headers,
      withCredentials: true,
    })
    const payload = (await res.json()) as APIResponse<UploadImageResponse>
    if (payload.error) {
      const err = payload.error
      throw new APIError(err.data, res)
    }
    return payload.data
  })

export {
  createImage,
  deleteImage,
  fetchAuthUserImages,
  fetchImage,
  fetchImages,
  updateImage,
}
