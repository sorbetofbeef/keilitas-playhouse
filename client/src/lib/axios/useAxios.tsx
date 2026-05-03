import { useAuth } from '@/core/context/AuthContext'
import { axiosAPI } from '@/lib/axios/axiosAPI'
import { useRouteContext } from '@tanstack/react-router'

export const useAxios = () => {
  const ctx = useRouteContext({ from: '__root__' })
  const { auth } = ctx
  const { api } = axiosAPI(auth, renewToken)

  return {
    api,
  }
}
