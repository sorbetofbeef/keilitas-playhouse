import { useCallback, useMemo } from 'react'
import type { AuthModel } from '@/models/auth'
import type { ServiceError, ServiceResponse } from '@/types/contracts'
import { useAuth } from '@/core/context/AuthContext'

export default function useServiceFn<T, R>(
  serviceFn: (
    payload: R,
    auth?: AuthModel,
    renewToken?: (userData: AuthModel) => void,
  ) => Promise<ServiceResponse<T> | ServiceError>,
) {
  const { auth, renewToken } = useAuth()
  const fn = useCallback(
    async (p: R) => {
      return await serviceFn(p, auth, renewToken)
    },
    [auth, renewToken, serviceFn],
  )

  return useMemo(() => {
    return fn
  }, [fn])
}
