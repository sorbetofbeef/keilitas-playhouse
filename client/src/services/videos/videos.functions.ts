import { createServerFn } from "@tanstack/react-start"
import { getRequestHeaders } from "@tanstack/react-start/server"
import { createVideo, fetchVideo, fetchVideos } from "./video.server"
import type { UploadVideoRequestPayload } from "./types"
import { APIError } from "@/lib/errors/server-errors"
import { createAuthMW } from "@/lib/session/session"

export const fetchAllVideosRequest = createServerFn({ method: "GET" }).handler(
  async () => {
    const res = await fetchVideos({ withCredentials: true })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  },
)

export const fetchAllUserVideosRequest = createServerFn({ method: "GET" })
  .middleware([createAuthMW()])
  .handler(async () => {
    const headers = getRequestHeaders()
    const res = await fetchVideos({ withCredentials: false, headers })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })

export const fetchVideoByIDRequest = createServerFn({ method: "GET" }).handler(
  async () => {
    const res = await fetchVideo({ withCredentials: false })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  },
)

export const uploadVideoRequest = createServerFn({ method: "POST" })
  .inputValidator((formData: FormData) => {
    return Object.fromEntries(formData) as UploadVideoRequestPayload
  })
  .middleware([createAuthMW()])
  .handler(async ({ data }) => {
    const headers = getRequestHeaders()
    const res = await createVideo(data, { headers, withCredentials: true })
    if (!res.ok) {
      throw new APIError(res.data)
    }
    return res.data
  })

export const UpdateVideoRequest = createServerFn({
  method: "POST",
})
  .inputValidator(
    (formData: FormData) =>
      Object.fromEntries(formData) as UploadVideoRequestPayload,
  )
  .middleware([createAuthMW()])
  .handler(async ({}) => {})
