import { createServerFn } from "@tanstack/react-start"
import {
  createImage,
  deleteImage,
  fetchAuthUserImages,
  fetchImage,
  fetchImages,
  updateImage,
} from "./image.server"
import type {
  DeleteImageRequestPayload,
  UpdateImageRequestPayload,
  UploadImageRequestPayload,
} from "./types"
import { APIError } from "@/lib/errors/server-errors"
import { checkAuthMW } from "@/lib/session/session.middleware"

const fetchImageRequest = createServerFn({ method: "GET" })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    const payload = await fetchImage({
      pathValues: [data.id],
    })
    if (!payload.ok) {
      throw new APIError(payload.data)
    }
    return payload.data
  })

const fetchAllImagesRequest = createServerFn({ method: "GET" }).handler(
  async () => {
    const payload = await fetchImages()
    if (!payload.ok) {
      throw new APIError(payload.data)
    }
    return payload.data
  },
)

const fetchAllUserImagesRequest = createServerFn({ method: "GET" })
  .middleware([checkAuthMW])
  .handler(async () => {
    const payload = await fetchAuthUserImages({ withCredentials: true })
    if (!payload.ok) {
      throw new APIError(payload.data)
    }
    return payload.data
  })

const updateImageRequest = createServerFn({ method: "POST" })
  .inputValidator((data: FormData) => {
    return Object.fromEntries(data) as UpdateImageRequestPayload
  })
  .middleware([checkAuthMW])
  .handler(async ({ data }) => {
    const payload = await updateImage(data, { withCredentials: true })
    if (!payload.ok) {
      throw new APIError(payload.data)
    }
    return payload.data
  })

const deleteImageRequest = createServerFn({ method: "POST" })
  .inputValidator((data: FormData) => {
    return Object.fromEntries(data) as DeleteImageRequestPayload
  })
  .middleware([checkAuthMW])
  .handler(async ({ data }) => {
    const payload = await deleteImage(data, { withCredentials: true })
    if (!payload.ok) {
      throw new APIError(payload.data)
    }
    return payload.data
  })

const createImageRequest = createServerFn({ method: "POST" })
  .inputValidator((data: FormData) => {
    return Object.fromEntries(data) as UploadImageRequestPayload
  })
  .middleware([checkAuthMW])
  .handler(async ({ data }) => {
    const payload = await createImage(data, { withCredentials: true })
    if (!payload.ok) {
      throw new APIError(payload.data)
    }
    return payload.data
  })

export {
  createImageRequest,
  deleteImageRequest,
  fetchAllUserImagesRequest,
  fetchImageRequest,
  fetchAllImagesRequest,
  updateImageRequest,
}
