import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useServerFn } from '@tanstack/react-start'
import { fetchAuthUserImages, fetchImage, fetchImages } from './service'
import type { ImageModel } from '@/models/image'
import type { FetchImageRequest } from './types'
import type { APIError } from '@/lib/errors/server-errors'

function useFetchImagesQuery() {
  const fetch = useServerFn(fetchAuthUserImages)
  const { data, status, error } = useQuery<Array<ImageModel>, APIError>({
    queryKey: ['user_images'],
    queryFn: () => fetch(),
    // queryFn: async () => {
    //   const { api } = API()
    //   const ep = new Endpoint(BackendEndpoints.FETCH_USER_IMAGES)
    //   const res = await api.get(ep)
    //   const payload = (await res.json()) as APIResponse<Array<ImageModel>>
    //   if (payload.error) {
    //     const err = payload.error
    //     throw new APIError(err.data, res)
    //   }
    //   return payload.data
    // },
  })

  return useMemo(() => {
    return {
      images: data,
      status,
      error,
    }
  }, [data, status, error])
}

function useFetchImageQuery({ id }: FetchImageRequest) {
  const fetch = useServerFn(fetchImage)
  const { data, status, error } = useQuery<ImageModel, APIError>({
    queryKey: ['image', { id: id }],
    queryFn: () => fetch({ data: { id } }),
    // queryFn: async () => {
    //   const { api } = API()
    //   const ep = new Endpoint(BackendEndpoints.FETCH_IMAGE_BY_ID, {
    //     values: [id],
    //   })
    //   const res = await api.get(ep)
    //   const payload = (await res.json()) as APIResponse<ImageModel>
    //   if (payload.error) {
    //     const err = payload.error
    //     throw new APIError(err.data, res)
    //   }
    //   return payload.data
    // },
  })

  return useMemo(
    () => ({
      image: data,
      status,
      error,
    }),
    [data, status, error],
  )
}

function useFetchAllImagesQuery() {
  const fetch = useServerFn(fetchImages)
  const { data, status, error } = useQuery<Array<ImageModel>, APIError>({
    queryKey: ['images'],
    queryFn: () => fetch(),
    // queryFn: async () => {
    //   const { api } = API()
    //   const ep = new Endpoint(BackendEndpoints.FETCH_IMAGES)
    //   const res = await api.get(ep)
    //   const payload = (await res.json()) as APIResponse<Array<ImageModel>>
    //   if (payload.error) {
    //     const err = payload.error
    //     throw new APIError(err.data, res)
    //   }
    //   return payload.data
    // },
  })

  return useMemo(() => {
    return {
      images: data,
      status,
      error,
    }
  }, [data, status, error])
}

export { useFetchAllImagesQuery, useFetchImageQuery, useFetchImagesQuery }
