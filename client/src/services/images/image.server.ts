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
import type { RequestConfig } from '@/lib/fetch/api.server'
import { Endpoint } from '@/lib/api/Endpoint'
import { BackendEndpoints } from '@/types/contracts'
import { createFetchAPI } from '@/lib/fetch/api.server'

const fetchImage = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_IMAGE_BY_ID, {
    values: [...config.pathValues!],
  })
  const res = await get(ep, config)
  console.log(res)
  return (await res.json()) as APIResponse<ImageModel>
}

const fetchImages = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_IMAGES)
  const res = await get(ep, config)
  console.log(res)
  return (await res.json()) as APIResponse<Array<ImageModel>>
}

const fetchAuthUserImages = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await get(ep, config)
  console.log(res)
  return (await res.json()) as APIResponse<Array<ImageModel>>
}

const updateImage = async (formData: FormData, config: RequestConfig) => {
  const data = Object.fromEntries(formData) as UpdateImageRequestPayload
  const { put } = createFetchAPI<UpdateImageRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.UPDATE_IMAGE_CONTENT, {
    values: [data.id],
  })
  const res = await put(ep, data, config)
  console.log(res)
  return (await res.json()) as APIResponse<UpdateImageResponse>
}

const deleteImage = async (formData: FormData, config: RequestConfig) => {
  const data = Object.fromEntries(formData) as DeleteImageRequestPayload
  const { del } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.DELETE_IMAGE_CONTENT, {
    values: [data.id],
  })
  const res = await del(ep, config)
  console.log(res)
  return (await res.json()) as APIResponse<DeleteImageResponse>
}

const createImage = async (formData: FormData, config: RequestConfig) => {
  const data = Object.fromEntries(formData) as UploadImageRequestPayload
  const { post } = createFetchAPI<UploadImageRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.UPLOAD_IMAGE_CONTENT, {
    queries: [['orientation', 'portrait']],
  })
  const res = await post(ep, data, config)
  console.log(res)
  return (await res.json()) as APIResponse<UploadImageResponse>
}

export {
  createImage,
  deleteImage,
  fetchAuthUserImages,
  fetchImage,
  fetchImages,
  updateImage,
}
