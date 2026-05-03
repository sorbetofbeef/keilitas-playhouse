import { useMutation } from '@tanstack/react-query'
import { useServerFn } from '@tanstack/react-start'
import { redirect } from '@tanstack/react-router'
import { authenticateUser, deauthenticateUser, registerUser } from './service'
import type { LoginRequestPayload, RegisterRequestPayload } from './types'
import type { APIError } from '@/lib/errors/server-errors'
import type { AuthModel } from '@/models/auth'
import { useServiceError } from '@/lib/errors/useServiceError'

export default function useAuthService() {
  const { handleServiceError } = useServiceError()
  const register = useServerFn(registerUser)
  const login = useServerFn(authenticateUser)
  const logout = useServerFn(deauthenticateUser)

  const {
    status: registerStatus,
    error: registerErr,
    mutate: registerFn,
  } = useMutation<AuthModel, APIError, FormData>({
    onSuccess: () => {
      throw redirect({ to: '/content/images' })
    },
    onError: (err) => {
      console.error(err)
      handleServiceError(err)
      return err
    },
    mutationFn: async (formData) => {
      const payload = Object.fromEntries(formData) as RegisterRequestPayload
      return register({ data: payload })
    },
  })

  const {
    status: loginStatus,
    error: loginErr,
    mutate: loginFn,
  } = useMutation<AuthModel, APIError, FormData>({
    onSuccess: () => {
      throw redirect({ to: '/content/images' })
    },
    onError: (err) => {
      console.error(err)
      handleServiceError(err)
      return err
    },
    mutationFn: async (formData) => {
      const payload = Object.fromEntries(formData) as LoginRequestPayload
      console.log(payload)
      return await login({ data: payload })
    },
  })

  const {
    status: logoutStatus,
    error: logoutErr,
    mutate: logoutFn,
  } = useMutation<string, APIError>({
    onSuccess: () => {
      throw redirect({ to: '/' })
    },
    onError: (err) => {
      console.error(err)
      handleServiceError(err)
      return err
    },
    mutationFn: async () => {
      const { id } = await logout()
      return id
    },
  })

  return {
    logout: { err: logoutErr, status: logoutStatus, logoutFn },
    login: { err: loginErr, status: loginStatus, loginFn },
    register: { err: registerErr, status: registerStatus, registerFn },
  }
}
