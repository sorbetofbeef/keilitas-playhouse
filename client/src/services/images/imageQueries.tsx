import { queryOptions } from '@tanstack/react-query'
import { getFn } from '../util/api'
import type { ImageModel } from '@/models/image'
import type { FetchImageRequest } from './types'
import type { APIError } from '@/lib/errors/server-errors'

function userImagesQueryOpts() {
  return queryOptions<Array<ImageModel>, APIError>({
    queryKey: ['private', 'images'],
    queryFn: async ({ queryKey }) =>
      await getFn<Array<ImageModel>>({ queryKey }),
  })
}

function imageQueryOpts({ id }: FetchImageRequest) {
  return queryOptions<ImageModel, APIError>({
    queryKey: ['public', 'images', id],
    queryFn: async ({ queryKey }) => await getFn<ImageModel>({ queryKey }),
  })
}

function allImagesQueryOpts() {
  return queryOptions<Array<ImageModel>, APIError>({
    queryKey: ['public', 'images'],
    queryFn: async ({ queryKey }) =>
      await getFn<Array<ImageModel>>({ queryKey }),
  })
}

export { userImagesQueryOpts, allImagesQueryOpts, imageQueryOpts }
