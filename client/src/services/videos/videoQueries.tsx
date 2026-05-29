import { queryOptions } from "@tanstack/react-query"
import {
  fetchAllUserVideosRequest,
  fetchAllVideosRequest,
  fetchVideoByIDRequest,
} from "./videos.functions"
import type { VideoModel } from "@/models/video"
import type { FetchVideoRequest } from "./types"
import type { APIError } from "@/lib/errors/server-errors"
import { getVideos } from "@/routes/content/-rsc/getVideos"

function userVideosQueryOpts() {
  return queryOptions({
    queryKey: ["private", "videos"],
    structuralSharing: false,
    queryFn: () => getVideos(),
  })
}

function videoQueryOpts({ id }: FetchVideoRequest) {
  return queryOptions<VideoModel, APIError>({
    queryKey: ["public", "videos", id],
    queryFn: () => fetchVideoByIDRequest({ data: { id } }),
  })
}

function allVideosQueryOpts() {
  return queryOptions<Array<VideoModel>, APIError>({
    queryKey: ["public", "videos"],
    queryFn: fetchAllVideosRequest,
  })
}

export { userVideosQueryOpts, allVideosQueryOpts, videoQueryOpts }
