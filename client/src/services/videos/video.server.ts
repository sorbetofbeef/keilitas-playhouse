import type { VideoModel } from "@/models/video"
import type {
  DeleteVideoRequestPayload,
  DeleteVideoResponse,
  UpdateVideoRequestPayload,
  UpdateVideoResponse,
  UploadVideoRequestPayload,
  UploadVideoResponse,
} from "./types"
import type {
  APIResponse,
  ServiceError,
  ServiceResponse,
} from "@/types/contracts"
import type { RequestConfig } from "@/lib/fetch/api.server"
import { Endpoint } from "@/lib/api/Endpoint"
import { BackendEndpoints } from "@/types/contracts"
import { createFetchAPI } from "@/lib/fetch/api.server"

const fetchVideo = async (
  config: RequestConfig,
): Promise<ServiceResponse<VideoModel> | ServiceError> => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_VIDEO_BY_ID, {
    values: [...config.pathValues!],
  })
  const res = await get(ep, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<VideoModel>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const fetchVideos = async (
  config: RequestConfig,
): Promise<ServiceResponse<Array<VideoModel>> | ServiceError> => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_VIDEOS)
  const res = await get(ep, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<Array<VideoModel>>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const fetchAuthUserVideos = async (
  config: RequestConfig,
): Promise<ServiceResponse<Array<VideoModel>> | ServiceError> => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_VIDEOS)
  const res = await get(ep, config)
  const payload = (await res.json()) as APIResponse<Array<VideoModel>>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const updateVideo = async (
  data: UpdateVideoRequestPayload,
  config: RequestConfig,
): Promise<ServiceResponse<UpdateVideoResponse> | ServiceError> => {
  const { put } = createFetchAPI<UpdateVideoRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.UPDATE_VIDEO_CONTENT, {
    values: [data.id],
  })
  const res = await put(ep, data, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<UpdateVideoResponse>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const deleteVideo = async (
  data: DeleteVideoRequestPayload,
  config: RequestConfig,
): Promise<ServiceResponse<DeleteVideoResponse> | ServiceError> => {
  const { del } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.DELETE_VIDEO_CONTENT, {
    values: [data.id],
  })
  const res = await del(ep, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<DeleteVideoResponse>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

const createVideo = async (
  data: UploadVideoRequestPayload,
  config: RequestConfig,
): Promise<ServiceResponse<UploadVideoResponse> | ServiceError> => {
  const { post } = createFetchAPI<UploadVideoRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.UPLOAD_VIDEO_CONTENT, {
    queries: [["orientation", "portrait"]],
  })
  const res = await post(ep, data, config)
  console.log(res)
  const payload = (await res.json()) as APIResponse<UploadVideoResponse>
  if (payload.error) {
    const { data: err, status, statusText } = payload.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: payload.data }
}

export {
  createVideo,
  deleteVideo,
  fetchAuthUserVideos,
  fetchVideo,
  fetchVideos,
  updateVideo,
}
