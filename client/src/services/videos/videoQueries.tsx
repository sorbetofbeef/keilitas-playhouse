import { queryOptions } from "@tanstack/react-query"
import { getFn } from "../util/api"
import type { VideoModel } from "@/models/video"
import type { FetchVideoRequest } from "./types"
import type { APIError } from "@/lib/errors/server-errors"

function userVideosQueryOpts() {
  return queryOptions<Array<VideoModel>, APIError>({
    queryKey: ["private", "videos"],
    queryFn: async ({ queryKey }) =>
      await getFn<Array<VideoModel>>({ queryKey }),
  })
}

function videoQueryOpts({ id }: FetchVideoRequest) {
  return queryOptions<VideoModel, APIError>({
    queryKey: ["public", "videos", id],
    queryFn: async ({ queryKey }) => await getFn<VideoModel>({ queryKey }),
  })
}

function allVideosQueryOpts() {
  return queryOptions<Array<VideoModel>, APIError>({
    queryKey: ["public", "videos"],
    queryFn: async ({ queryKey }) =>
      await getFn<Array<VideoModel>>({ queryKey }),
  })
}

export { userVideosQueryOpts, allVideosQueryOpts, videoQueryOpts }
