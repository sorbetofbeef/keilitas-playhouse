import { createServerFn } from "@tanstack/react-start"
import {
  createVideo,
  deleteVideo,
  fetchAuthUserVideos,
  fetchVideo,
  fetchVideos,
  updateVideo,
} from "./video.server"
import type {
  DeleteVideoRequestPayload,
  UpdateVideoRequestPayload,
  UploadVideoRequestPayload,
} from "./types"
import { APIError } from "@/lib/errors/server-errors"
import { authorizationMW } from "@/lib/session/session.middleware"

export const fetchAllVideosRequest = createServerFn({ method: "GET" }).handler(
  async () => {
    const res = await fetchVideos()
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  },
)

export const fetchAllUserVideosRequest = createServerFn({ method: "GET" })
  .middleware([authorizationMW])
  .handler(async ({ context: { auth } }) => {
    const res = await fetchAuthUserVideos(auth, { withCredentials: true })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })

export const fetchVideoByIDRequest = createServerFn({ method: "GET" })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const res = await fetchVideo({
      pathValues: [data.id],
    })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })

export const uploadVideoRequest = createServerFn({ method: "POST" })
  .inputValidator((formData: FormData) => {
    return Object.fromEntries(formData) as UploadVideoRequestPayload
  })
  .middleware([authorizationMW])
  .handler(async ({ data, context: { auth } }) => {
    const res = await createVideo(data, auth, {
      withCredentials: true,
    })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })

export const updateVideoRequest = createServerFn({
  method: "POST",
})
  .inputValidator((formData: FormData) => {
    const payload = Object.fromEntries(formData) as UpdateVideoRequestPayload
    return payload
  })
  .middleware([authorizationMW])
  .handler(async ({ data, context: { auth } }) => {
    const res = await updateVideo(data, auth, {
      withCredentials: true,
    })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })

export const deleteVideoRequest = createServerFn({
  method: "POST",
})
  .inputValidator((formData: FormData) => {
    const payload = Object.fromEntries(formData) as DeleteVideoRequestPayload
    return payload
  })
  .middleware([authorizationMW])
  .handler(async ({ data, context: { auth } }) => {
    const res = await deleteVideo(data, auth, { withCredentials: true })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })
