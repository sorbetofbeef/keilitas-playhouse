import { useMutation } from "@tanstack/react-query"
import { redirect, useNavigate } from "@tanstack/react-router"
import { postFn } from "../util/api"
import { loginUser, registerUser } from "./auth.functions"
import { userDeauthentication } from "./auth.server"
import type { APIError } from "@/lib/errors/server-errors"
import type { AuthModel } from "@/models/auth"
import { setSessionUser } from "@/lib/session/session"

export default function useAuthService() {
  const logoutKey: ReadonlyArray<string> = ["public", "logout"]
  const loginNav = useNavigate({ from: "/auth/login" })

  const {
    status: registerStatus,
    error: registerErr,
    mutate: registerFn,
  } = useMutation<AuthModel, APIError, { data: FormData }>({
    onSuccess: () => {
      throw redirect({ to: "/content/images" })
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
      await setSessionUser({ data })
      await loginNav({ to: "/content/images", reloadDocument: true })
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
    mutationKey: logoutKey,
    mutationFn: userDeauthentication,
  })

  return {
    logout: { err: logoutErr, status: logoutStatus, logoutFn },
    login: { err: loginErr, status: loginStatus, loginFn },
    register: { err: registerErr, status: registerStatus, registerFn },
  }
}
