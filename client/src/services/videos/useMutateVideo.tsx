import { useMutation } from "@tanstack/react-query"
import { deleteFn, postFn, putFn } from "../util/api"
import type { QueryClient } from "@tanstack/react-query"
import type {
  DeleteVideoResponse,
  UpdateVideoResponse,
  UploadVideoResponse,
} from "./types"
import type { ClientWsMessage } from "@/types/contracts"
import type { APIError } from "@/lib/errors/server-errors"
import type { VideoModel } from "@/models/video"
import { ContentType } from "@/core/types"
import { useVidProcessorStream } from "@/hooks/ws/useVidProcessorStream"
import { ServerEvents } from "@/types/contracts"

export default function useMutateVideo(
  userID: string,
  queryClient: QueryClient,
) {
  const { sendMessage } = useVidProcessorStream({ userID, queryClient })
  const mutationKey: ReadonlyArray<string> = ["private", "videos"]

  const {
    mutate: updateVideoFn,
    status: updateStatus,
    error: updateError,
  } = useMutation<
    UpdateVideoResponse,
    APIError,
    { data: FormData },
    VideoModel
  >({
    onError: (err) => {
      console.error(err)
      return err
      // handleServiceError(err)
    },
    onSuccess: (_data, _vars, _, ctx) => {
      ctx.client.invalidateQueries({
        queryKey: ["private", "public", "videos"],
      })
    },
    mutationKey,
    mutationFn: ({ data }) => putFn<UpdateVideoResponse>({ mutationKey, data }),
  })

  const {
    mutate: deleteVideoFn,
    status: deleteStatus,
    error: deleteError,
  } = useMutation<DeleteVideoResponse, APIError, { data: FormData }>({
    onError: (err) => {
      // handleServiceError(err)
      console.error(err)
      return err
    },
    onSuccess: (_data, _vars, _, ctx) => {
      return ctx.client.invalidateQueries({
        queryKey: ["public", "private", "videos"],
      })
    },
    mutationKey,
    mutationFn: ({ data }) =>
      deleteFn<DeleteVideoResponse>({ mutationKey, data }),
  })

  const {
    mutate: uploadVideoFn,
    status: uploadStatus,
    error: uploadError,
    variables: uploadVariable,
    data: uploadData,
  } = useMutation<UploadVideoResponse, APIError, { data: FormData }>({
    onSuccess: async (video, { data: formData }) => {
      const uploadURL = video.upload_url
      const file = formData.get("file") as File
      const title = formData.get("title") as string
      const ownerID = video.owner_id
      if (file instanceof File) {
        const fData = new FormData()
        fData.set("file", file)
        const newRes = await fetch(uploadURL, {
          method: "PUT",
          headers: { "Content-Type": "video/mp4" },
          body: file, // The actual file data
        })
        console.log("Video uploading...")
        console.log(newRes)
        if (newRes.status >= 200 && newRes.status < 300) {
          console.log("Upload to Google Cloud Storage completed")
          if (ownerID) {
            const msg: ClientWsMessage = {
              type: ServerEvents.VidProcessorCmdProcessVideo,
              data: {
                id: video.id,
                is_portrait: true,
                owner_id: ownerID,
                alt: title,
                filename: video.filename,
                content_type: ContentType.VIDEO,
              },
            }
            console.log("Sending event data to server")
            console.log(
              "Event type: ",
              ServerEvents.VidProcessorCmdProcessVideo,
            )
            sendMessage(msg)
          }
        }
      }
    },
    onError: (err) => {
      console.error(err)
      return err
    },
    mutationKey,
    mutationFn: ({ data }) =>
      postFn<UploadVideoResponse>({ mutationKey, data }),
  })

  return {
    error: uploadError ?? updateError ?? deleteError,
    uploadVideo: {
      uploadFn: uploadVideoFn,
      status: uploadStatus,
      vars: uploadVariable,
      data: uploadData,
    },
    deleteVideo: {
      deleteFn: deleteVideoFn,
      status: deleteStatus,
    },
    updateVideo: {
      updateFn: updateVideoFn,
      status: updateStatus,
    },
  }
}
