import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import type { AxiosInstance } from 'axios'
import type { APIResponse, ClientWsMessage } from '@/types/contracts'
import type { UpdateUserResponsePayload } from '@/types/response'
import { ContentType, ImageAnchor } from '@/core/types'
import getDefaultImageSizes from '@/core/util/images'
import { Endpoint } from '@/lib/axios/Endpoint'
import { BackendEndpoints, ServerEvents } from '@/types/contracts'

export default function useMutateUser({
  api,
  userID,
  sendMessage,
  processorStatus,
  filename,
  closeModal,
}: {
  api: AxiosInstance
  userID: string | undefined
  sendMessage: (message: ClientWsMessage) => void
  filename: string | undefined
  closeModal: () => void
  processorStatus: ServerEvents | null
}) {
  const [resErr, setResErr] = useState<Error | null>(null)
  const ep = new Endpoint(BackendEndpoints.UPDATE_USER_PROFILE, {
    query: [['orientation', 'portrait']],
  })
  const { mutate, status } = useMutation<
    APIResponse<UpdateUserResponsePayload>,
    Error,
    FormData
  >({
    onSuccess: async (data, formData, _, ctx) => {
      const userResponse = data.data
      const uploadURL = userResponse.avatar.upload_url
      const file = formData.get('file')
      const username = userResponse.username
      try {
        if (file instanceof File) {
          const fData = new FormData()
          fData.set('file', file)
          const newRes = await fetch(uploadURL, {
            method: 'PUT',
            headers: { 'Content-Type': 'image/jpeg' },
            body: file, // The actual file data
          })
          if (newRes.status >= 200 && newRes.status < 300) {
            if (userID) {
              const sizeMap = new Map(Object.entries(getDefaultImageSizes()))
              const msg: ClientWsMessage = {
                type: ServerEvents.ProcessorCmdProcessAvatar,
                data: {
                  id: userResponse.id,
                  is_portrait: true,
                  owner_id: userID,
                  alt: username,
                  filename: userResponse.avatar.filename,
                  content_type: ContentType.AVATAR,
                  anchor: ImageAnchor.TOP,
                  sizes: sizeMap,
                },
              }
              sendMessage(msg)
              if (processorStatus === ServerEvents.ImageEventConfigUpdated) {
                ctx.client.invalidateQueries()
              }
            }
          }
        }
      } catch (err) {
        if (err instanceof Error) {
          setResErr(err)
        }
      }
    },
    onSettled: () => {
      closeModal()
    },
    mutationFn: async (formData) => {
      const [url] = ep.toHandler()
      let values = Object.fromEntries(formData)
      if (filename) {
        values = {
          ...values,
          filename,
        }
      }
      const res = await api.put(url, values)
      return res.data
    },
  })

  return {
    action: mutate,
    status,
    error: resErr,
  }
}
