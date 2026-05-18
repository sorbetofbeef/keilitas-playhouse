import { useMutation } from '@tanstack/react-query'
import { putFn } from '../util/api'
import type { APIError } from '@/lib/errors/server-errors'

function useMutateUser() {
  const mutationKey = ['private', 'user']
  const {
    mutate: updateFn,
    error,
    status,
  } = useMutation<UpdateUserResponse, APIError, { data: FormData }>({
    onError: (err) => {
      console.error(err)
    },
    onSuccess: (_data, _var, _result, ctx) => {
      ctx.client.invalidateQueries({ queryKey: ['user'] })
    },
    mutationKey,
    mutationFn: async ({ data }) =>
      putFn<UpdateUserResponse>({ data, mutationKey }),
  })

  return {
    updateFn,
    error,
    status,
  }
}

export { useMutateUser }
