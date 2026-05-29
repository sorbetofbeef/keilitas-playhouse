import { useMutation } from "@tanstack/react-query"
import {
  createImageRequest,
  deleteImageRequest,
  updateImageRequest,
} from "./image.functions"
import type { QueryClient } from "@tanstack/react-query"
import type {
  DeleteImageResponse,
  UpdateImageResponse,
  UploadImageResponse,
} from "./types"
import type { ClientWsMessage } from "@/types/contracts"
import type { APIError } from "@/lib/errors/server-errors"
import type { ImageModel } from "@/models/image"
import { ContentType, ImageAnchor } from "@/core/types"
import { useImgProcessorStream } from "@/hooks/ws/useProcessorStream"
import { ServerEvents } from "@/types/contracts"

export default function useMutateImage(
  userID: string,
  queryClient: QueryClient,
) {
  const { sendMessage } = useImgProcessorStream({ userID, queryClient })

  const {
    mutate: updateImageFn,
    status: updateStatus,
    error: updateError,
  } = useMutation<
    UpdateImageResponse,
    APIError,
    { data: FormData },
    ImageModel
  >({
    onError: (err) => {
      console.error(err)
      return err
      // handleServiceError(err)
    },
    onSuccess: (_data, _vars, _, ctx) => {
      ctx.client.invalidateQueries({
        queryKey: ["private", "public", "images"],
      })
    },
    mutationFn: updateImageRequest,
  })

  const {
    mutate: deleteImageFn,
    status: deleteStatus,
    error: deleteError,
  } = useMutation<DeleteImageResponse, APIError, { data: FormData }>({
    onError: (err) => {
      // handleServiceError(err)
      console.error(err)
      return err
    },
    onSuccess: (_data, _vars, _, ctx) => {
      return ctx.client.invalidateQueries({
        queryKey: ["public", "private", "images"],
      })
    },
    mutationFn: deleteImageRequest,
  })

  const {
    mutate: uploadImageFn,
    status: uploadStatus,
    error: uploadError,
    variables: uploadVariable,
    data: uploadData,
  } = useMutation<UploadImageResponse, APIError, { data: FormData }>({
    onSuccess: async (image, { data: formData }) => {
      const uploadURL = image.upload_url
      const file = formData.get("file") as File
      const title = formData.get("title") as string
      const ownerID = image.owner_id
      if (file instanceof File) {
        const fData = new FormData()
        fData.set("file", file)
        const newRes = await fetch(uploadURL, {
          method: "PUT",
          headers: { "Content-Type": "image/jpeg" },
          body: file, // The actual file data
        })
        console.log("Image uploading...")
        console.log(newRes)
        if (newRes.status >= 200 && newRes.status < 300) {
          console.log("Upload to Google Cloud Storage completed")
          if (ownerID) {
            const msg: ClientWsMessage = {
              type: ServerEvents.ProcessorCmdProcessImage,
              data: {
                id: image.id,
                is_portrait: true,
                owner_id: ownerID,
                alt: title,
                filename: image.filename,
                content_type: ContentType.IMAGE,
                anchor: ImageAnchor.TOP,
              },
            }
            console.log("Sending event data to server")
            console.log("Event type: ", ServerEvents.ProcessorCmdProcessImage)
            sendMessage(msg)
          }
        }
      }
    },
    onError: (err) => {
      console.error(err)
      return err
    },
    mutationFn: createImageRequest,
  })

  return {
    error: uploadError ?? updateError ?? deleteError,
    uploadImage: {
      uploadFn: uploadImageFn,
      status: uploadStatus,
      vars: uploadVariable,
      data: uploadData,
    },
    deleteImage: {
      deleteFn: deleteImageFn,
      status: deleteStatus,
    },
    updateImage: {
      updateFn: updateImageFn,
      status: updateStatus,
    },
  }
}
