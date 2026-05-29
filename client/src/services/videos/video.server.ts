import type { VideoModel } from "@/models/video"
import type {
  DeleteVideoRequestPayload,
  DeleteVideoResponse,
  UpdateVideoRequestPayload,
  UpdateVideoResponse,
  UploadVideoRequestPayload,
  UploadVideoResponse,
} from "./types"
import type { ServiceError, ServiceResponse } from "@/types/contracts"
import type { RequestProps } from "@/lib/fetch/api.server"
import type { AuthModel } from "@/models/auth"
import { Endpoint } from "@/lib/api/Endpoint"
import { BackendEndpoints } from "@/types/contracts"
import { createFetchAPI } from "@/lib/fetch/api.server"

const fetchVideo = async (
  config?: Partial<RequestProps>,
): Promise<ServiceResponse<VideoModel> | ServiceError> => {
  const { get } = createFetchAPI<VideoModel>()
  const ep = new Endpoint(BackendEndpoints.FETCH_VIDEO_BY_ID, {
    values: config?.pathValues as Array<string>,
  })
  const res = await get(ep, config)
  console.log(res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const fetchVideos = async (
  config?: Partial<RequestProps>,
): Promise<ServiceResponse<Array<VideoModel>> | ServiceError> => {
  const { get } = createFetchAPI<Array<VideoModel>>()
  const ep = new Endpoint(BackendEndpoints.FETCH_VIDEOS)
  const res = await get(ep, config)
  console.log(res)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const fetchAuthUserVideos = async (
  auth: AuthModel,
  config?: Partial<RequestProps>,
): Promise<ServiceResponse<Array<VideoModel>> | ServiceError> => {
  const { get } = createFetchAPI<Array<VideoModel>>(auth)
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_VIDEOS)
  const res = await get(ep, config)
  if (res.error) {
    const { data: err, status, statusText } = res.error
    return { ok: false, data: { data: err, status, statusText } }
  }
  return { ok: true, data: res.data }
}

const updateVideo = async (
  data: UpdateVideoRequestPayload,
  auth: AuthModel,
  config?: Partial<RequestProps>,
): Promise<ServiceResponse<UpdateVideoResponse> | ServiceError> => {
  const { put } = createFetchAPI<
    UpdateVideoResponse,
    UpdateVideoRequestPayload
  >(auth)
  const ep = new Endpoint(BackendEndpoints.UPDATE_VIDEO_CONTENT, {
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

const deleteVideo = async (
  data: DeleteVideoRequestPayload,
  auth: AuthModel,
  config?: Partial<RequestProps>,
): Promise<ServiceResponse<DeleteVideoResponse> | ServiceError> => {
  const { del } = createFetchAPI<
    DeleteVideoResponse,
    DeleteVideoRequestPayload
  >(auth)
  const ep = new Endpoint(BackendEndpoints.DELETE_VIDEO_CONTENT, {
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

const createVideo = async (
  data: UploadVideoRequestPayload,
  auth: AuthModel,
  config?: Partial<RequestProps>,
): Promise<ServiceResponse<UploadVideoResponse> | ServiceError> => {
  const { post } = createFetchAPI<
    UploadVideoResponse,
    UploadVideoRequestPayload
  >(auth)
  const ep = new Endpoint(BackendEndpoints.UPLOAD_VIDEO_CONTENT, {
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
  createVideo,
  deleteVideo,
  fetchAuthUserVideos,
  fetchVideo,
  fetchVideos,
  updateVideo,
}
