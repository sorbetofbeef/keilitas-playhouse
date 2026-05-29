import { useMutation } from "@tanstack/react-query"
import { redirect, useNavigate } from "@tanstack/react-router"
import { loginUser, logoutUser, registerUser } from "./auth.functions"
import type { APIError } from "@/lib/errors/server-errors"
import type { AuthModel } from "@/models/auth"
import { setAuthToken } from "@/lib/session/session.functions"

export default function useAuthService() {
  const loginNav = useNavigate({ from: "/auth/login" })

  const {
    status: registerStatus,
    error: registerErr,
    mutate: registerFn,
  } = useMutation<AuthModel, APIError, { data: FormData }>({
    onSuccess: async (data) => {
      await setAuthToken({ data })
      throw redirect({ to: "/content/videos", reloadDocument: true })
    },
    onError: (err) => {
      console.error(err)
      // handleServiceError(err)
      return err
    },
    mutationFn: registerUser,
  })

  const {
    status: loginStatus,
    error: loginErr,
    mutate: loginFn,
  } = useMutation<AuthModel, APIError, { data: FormData }>({
    onSuccess: async (data) => {
      await setAuthToken({ data })
      await loginNav({ to: "/content/videos", reloadDocument: true })
    },
    onError: (err) => {
      console.error(err)
      return err
    },
    mutationFn: loginUser,
  })

  const {
    status: logoutStatus,
    error: logoutErr,
    mutate: logoutFn,
  } = useMutation<void, APIError, undefined>({
    onSuccess: () => {
      throw redirect({ to: "/", reloadDocument: true })
    },
    onError: (err) => {
      console.error(err)
      // handleServiceError(err)
      return err
    },
    mutationFn: logoutUser,
  })

  return {
    logout: { err: logoutErr, status: logoutStatus, logoutFn },
    login: { err: loginErr, status: loginStatus, loginFn },
    register: { err: registerErr, status: registerStatus, registerFn },
  }
}
