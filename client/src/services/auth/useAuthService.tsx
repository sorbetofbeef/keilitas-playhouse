import { useMutation } from '@tanstack/react-query'
import { redirect, useNavigate } from '@tanstack/react-router'
import { postFn } from '../util/api'
import type { APIError } from '@/lib/errors/server-errors'
import type { AuthModel } from '@/models/auth'
import { setSessionUser } from '@/lib/session/session'

export default function useAuthService() {
  // const { handleServiceError } = useServiceError()
  const registerKey: ReadonlyArray<string> = ['public', 'register']
  const loginKey: ReadonlyArray<string> = ['public', 'login']
  const logoutKey: ReadonlyArray<string> = ['public', 'logout']
  const loginNav = useNavigate({ from: '/auth/login' })
  const registerNav = useNavigate({ from: '/auth/register' })

  const {
    status: registerStatus,
    error: registerErr,
    mutate: registerFn,
  } = useMutation<AuthModel, APIError, { data: FormData }>({
    onSuccess: () => {
      throw redirect({ to: '/content/images' })
    },
    onError: (err) => {
      console.error(err)
      // handleServiceError(err)
      return err
    },
    mutationKey: registerKey,
    mutationFn: async ({ data }) =>
      await postFn({ mutationKey: registerKey, data }),
  })

  const {
    status: loginStatus,
    error: loginErr,
    mutate: loginFn,
  } = useMutation<AuthModel, APIError, { data: FormData }>({
    onSuccess: async (data) => {
      await setSessionUser({ data })
      await loginNav({ to: '/content/images', reloadDocument: true })
    },
    onError: (err) => {
      console.error(err)
      return err
    },
    mutationKey: loginKey,
    mutationFn: async ({ data }) =>
      await postFn({ mutationKey: loginKey, data }),
  })

  const {
    status: logoutStatus,
    error: logoutErr,
    mutate: logoutFn,
  } = useMutation<void, APIError, undefined>({
    onSuccess: () => {
      throw redirect({ to: '/', reloadDocument: true })
    },
    onError: (err) => {
      console.error(err)
      // handleServiceError(err)
      return err
    },
    mutationKey: logoutKey,
    mutationFn: async () => await postFn({ mutationKey: logoutKey }),
  })

  return {
    logout: { err: logoutErr, status: logoutStatus, logoutFn },
    login: { err: loginErr, status: loginStatus, loginFn },
    register: { err: registerErr, status: registerStatus, registerFn },
  }
}
