import type { ImageModel } from "@/models/image"
import type {
  DeleteImageRequestPayload,
  DeleteImageResponse,
  UpdateImageRequestPayload,
  UpdateImageResponse,
  UploadImageRequestPayload,
  UploadImageResponse,
} from "./types"
import type { RequestConfig } from "@/lib/fetch/api.server"
import type { ServiceError, ServiceResponse } from "@/types/contracts"
import { Endpoint } from "@/lib/api/Endpoint"
import { BackendEndpoints } from "@/types/contracts"
import { createFetchAPI } from "@/lib/fetch/api.server"

const fetchImage = async (
  config?: RequestConfig,
): Promise<ServiceResponse<ImageModel> | ServiceError> => {
  const { get } = createFetchAPI<ImageModel>()
  const ep = new Endpoint(BackendEndpoints.FETCH_IMAGE_BY_ID, {
    values: config?.pathValues ? [...config.pathValues] : undefined,
  })
  const res = await get(ep, config)
  console.log(res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const fetchImages = async (
  config?: RequestConfig,
): Promise<ServiceResponse<Array<ImageModel>> | ServiceError> => {
  const { get } = createFetchAPI<Array<ImageModel>>()
  const ep = new Endpoint(BackendEndpoints.FETCH_IMAGES)
  const res = await get(ep, config)
  console.log(res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const fetchAuthUserImages = async (
  config?: RequestConfig,
): Promise<ServiceResponse<Array<ImageModel>> | ServiceError> => {
  const { get } = createFetchAPI<Array<ImageModel>>()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
  const res = await get(ep, config)
  console.log(res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const updateImage = async (
  data: UpdateImageRequestPayload,
  config?: RequestConfig,
): Promise<ServiceResponse<UpdateImageResponse> | ServiceError> => {
  const { put } = createFetchAPI<
    UpdateImageResponse,
    UpdateImageRequestPayload
  >()
  const ep = new Endpoint(BackendEndpoints.UPDATE_IMAGE_CONTENT, {
    values: [data.id],
  })
  const res = await put(ep, data, config)
  console.log(res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const deleteImage = async (
  data: DeleteImageRequestPayload,
  config?: RequestConfig,
): Promise<ServiceResponse<DeleteImageResponse> | ServiceError> => {
  const { del } = createFetchAPI<
    DeleteImageResponse,
    DeleteImageRequestPayload
  >()
  const ep = new Endpoint(BackendEndpoints.DELETE_IMAGE_CONTENT, {
    values: [data.id],
  })
  const res = await del(ep, config)
  console.log(res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const createImage = async (
  data: UploadImageRequestPayload,
  config?: RequestConfig,
): Promise<ServiceResponse<UploadImageResponse> | ServiceError> => {
  const { post } = createFetchAPI<
    UploadImageResponse,
    UploadImageRequestPayload
  >()
  const ep = new Endpoint(BackendEndpoints.UPLOAD_IMAGE_CONTENT, {
    queries: [["orientation", "portrait"]],
  })
  const res = await post(ep, data, config)
  console.log(res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

export {
  createImage,
  deleteImage,
  fetchAuthUserImages,
  fetchImage,
  fetchImages,
  updateImage,
}
