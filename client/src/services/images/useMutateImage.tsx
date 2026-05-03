import { useMutation } from '@tanstack/react-query'
import { createImage, deleteImage, updateImage } from './service'
import type {
  DeleteImageRequestPayload,
  DeleteImageResponse,
  UpdateImageRequestPayload,
  UpdateImageResponse,
  UploadImageRequestPayload,
  UploadImageResponse,
} from './types'
import type { ClientWsMessage } from '@/types/contracts'
import type { APIError } from '@/lib/errors/server-errors'
import { ContentType, ImageAnchor } from '@/core/types'
import getDefaultImageSizes from '@/core/util/images'
import { useProcessorStream } from '@/hooks/ws/useProcessorStream'
import { useServiceError } from '@/lib/errors/useServiceError'
import { ServerEvents } from '@/types/contracts'

export default function useMutateImage(userID: string) {
  const { handleServiceError } = useServiceError()
  const { sendMessage } = useProcessorStream({ userID })

  const {
    mutate: updateImageFn,
    status: updateStatus,
    error: updateError,
  } = useMutation<UpdateImageResponse, APIError, FormData>({
    onError: (err) => {
      handleServiceError(err)
    },
    onSuccess: (_data, _vars, _, ctx) => {
      ctx.client.invalidateQueries({ queryKey: ['user_images'] })
    },
    mutationFn: async (formData) => {
      const data = Object.fromEntries(formData) as UpdateImageRequestPayload
      return await updateImage({ data })
    },
  })

  const {
    mutate: deleteImageFn,
    status: deleteStatus,
    error: deleteError,
  } = useMutation<DeleteImageResponse, APIError, DeleteImageRequestPayload>({
    onError: (err) => {
      handleServiceError(err)
      return err
    },
    onSuccess: (_data, _vars, _, ctx) => {
      ctx.client.invalidateQueries({ queryKey: ['user', 'images'] })
    },
    mutationFn: async ({ id }: { id: string }) => {
      return await deleteImage({ data: { id } })
    },
  })

  const {
    mutate: uploadImageFn,
    status: uploadStatus,
    error: uploadError,
    variables: uploadVariable,
    data: uploadData,
  } = useMutation<UploadImageResponse, APIError, FormData>({
    onSuccess: async (image, formData) => {
      const uploadURL = image.upload_url
      const file = formData.get('file') as File
      const title = formData.get('title') as string
      const ownerID = image.owner_id
      if (file instanceof File) {
        const fData = new FormData()
        fData.set('file', file)
        const newRes = await fetch(uploadURL, {
          method: 'PUT',
          headers: { 'Content-Type': 'image/jpeg' },
          body: file, // The actual file data
        })
        console.log('Image uploading...')
        console.log(newRes)
        if (newRes.status >= 200 && newRes.status < 300) {
          console.log('Upload to Google Cloud Storage completed')
          const sizeMap = new Map(Object.entries(getDefaultImageSizes()))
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
                sizes: sizeMap,
              },
            }
            console.log('Sending event data to server')
            console.log('Event type: ', ServerEvents.ProcessorCmdProcessImage)
            sendMessage(msg)
          }
        }
      }
    },
    onError: (err) => {
      handleServiceError(err)
      return err
    },
    mutationFn: async (formData: FormData) => {
      const payload = Object.fromEntries(formData) as UploadImageRequestPayload
      return await createImage({ data: payload })
    },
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
