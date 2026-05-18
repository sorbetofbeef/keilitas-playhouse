import type { VideoModel } from "@/models/video"
import type {
  DeleteVideoRequestPayload,
  DeleteVideoResponse,
  UpdateVideoRequestPayload,
  UpdateVideoResponse,
  UploadVideoRequestPayload,
  UploadVideoResponse,
} from "./types"
import type { APIResponse } from "@/types/contracts"
import type { RequestConfig } from "@/lib/fetch/api.server"
import { Endpoint } from "@/lib/api/Endpoint"
import { BackendEndpoints } from "@/types/contracts"
import { createFetchAPI } from "@/lib/fetch/api.server"

const fetchVideo = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_VIDEO_BY_ID, {
    values: [...config.pathValues!],
  })
  const res = await get(ep, config)
  console.log(res)
  return (await res.json()) as APIResponse<VideoModel>
}

const fetchVideos = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_VIDEOS)
  const res = await get(ep, config)
  console.log(res)
  return (await res.json()) as APIResponse<Array<VideoModel>>
}

const fetchAuthUserVideos = async (config: RequestConfig) => {
  const { get } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.FETCH_USER_VIDEOS)
  const res = await get(ep, config)
  console.log(res)
  return (await res.json()) as APIResponse<Array<VideoModel>>
}

const updateVideo = async (formData: FormData, config: RequestConfig) => {
  const data = Object.fromEntries(formData) as UpdateVideoRequestPayload
  const { put } = createFetchAPI<UpdateVideoRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.UPDATE_VIDEO_CONTENT, {
    values: [data.id],
  })
  const res = await put(ep, data, config)
  console.log(res)
  return (await res.json()) as APIResponse<UpdateVideoResponse>
}

const deleteVideo = async (formData: FormData, config: RequestConfig) => {
  const data = Object.fromEntries(formData) as DeleteVideoRequestPayload
  const { del } = createFetchAPI()
  const ep = new Endpoint(BackendEndpoints.DELETE_VIDEO_CONTENT, {
    values: [data.id],
  })
  const res = await del(ep, config)
  console.log(res)
  return (await res.json()) as APIResponse<DeleteVideoResponse>
}

const createVideo = async (formData: FormData, config: RequestConfig) => {
  const data = Object.fromEntries(formData) as UploadVideoRequestPayload
  const { post } = createFetchAPI<UploadVideoRequestPayload>()
  const ep = new Endpoint(BackendEndpoints.UPLOAD_VIDEO_CONTENT, {
    queries: [["orientation", "portrait"]],
  })
  const res = await post(ep, data, config)
  console.log(res)
  return (await res.json()) as APIResponse<UploadVideoResponse>
}

export {
  createVideo,
  deleteVideo,
  fetchAuthUserVideos,
  fetchVideo,
  fetchVideos,
  updateVideo,
}
