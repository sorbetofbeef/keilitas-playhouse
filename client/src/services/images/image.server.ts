import type { ImageModel } from "@/models/image"
import type {
  DeleteImageRequestPayload,
  DeleteImageResponse,
  UpdateImageRequestPayload,
  UpdateImageResponse,
  UploadImageRequestPayload,
  UploadImageResponse,
} from "./types"
import type { APIResponse } from "@/types/contracts"
import type { RequestConfig } from "@/lib/fetch/api.server"
import { Endpoint } from "@/lib/api/Endpoint"
import { BackendEndpoints } from "@/types/contracts"
import { createFetchAPI } from "@/lib/fetch/api.server"

const fetchImage = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_IMAGE_BY_ID, {
    values: [...config.pathValues!],
  })
  const res = await get(ep, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<ImageModel>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const fetchImages = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_IMAGES)
  const res = await get(ep, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<Array<ImageModel>>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const fetchAuthUserImages = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await get(ep, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<Array<ImageModel>>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const updateImage = async (
  data: UpdateImageRequestPayload,
  config: RequestConfig,
) => {
  const { put } = createFetchAPI<UpdateImageRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.UPDATE_IMAGE_CONTENT, {
    values: [data.id],
  })
  const res = await put(ep, data, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<UpdateImageResponse>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const deleteImage = async (
  data: DeleteImageRequestPayload,
  config: RequestConfig,
) => {
  const { del } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.DELETE_IMAGE_CONTENT, {
    values: [data.id],
  })
  const res = await del(ep, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<DeleteImageResponse>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const createImage = async (
  data: UploadImageRequestPayload,
  config: RequestConfig,
) => {
  const { post } = createFetchAPI<UploadImageRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.UPLOAD_IMAGE_CONTENT, {
    queries: [["orientation", "portrait"]],
  })
  const res = await post(ep, data, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<UploadImageResponse>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

export {
  createImage,
  deleteImage,
  fetchAuthUserImages,
  fetchImage,
  fetchImages,
  updateImage,
}
