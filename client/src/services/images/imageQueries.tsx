import { queryOptions } from "@tanstack/react-query"
import {
  fetchAllImagesRequest,
  fetchAllUserImagesRequest,
  fetchImageRequest,
} from "./image.functions"
import type { ImageModel } from "@/models/image"
import type { FetchImageRequest } from "./types"
import type { APIError } from "@/lib/errors/server-errors"

function userImagesQueryOpts() {
  return queryOptions<Array<ImageModel>, APIError>({
    queryKey: ["private", "images"],
    queryFn: fetchAllUserImagesRequest,
  })
}

function imageQueryOpts({ id }: FetchImageRequest) {
  return queryOptions<ImageModel, APIError>({
    queryKey: ["public", "images", id],
    queryFn: () => fetchImageRequest({ data: { id } }),
  })
}

function allImagesQueryOpts() {
  return queryOptions<Array<ImageModel>, APIError>({
    queryKey: ["public", "images"],
    queryFn: fetchAllImagesRequest,
  })
}

export { userImagesQueryOpts, allImagesQueryOpts, imageQueryOpts }
