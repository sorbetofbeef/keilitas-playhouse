// contexts/auth.tsx
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from 'react'
import type { AuthModel } from '@/models/auth'
import type { UserModel } from '@/models/user'
import type { ReactNode } from 'react'
import { handleServiceError } from '@/lib/errors/errors'
import { APIError } from '@/lib/errors/server-errors'
import { authReducer, userSkeleton } from '@/services/auth/authReducer'
import { renewAuth } from '@/services/auth/auth.server'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, dispatch] = useReducer(authReducer, userSkeleton)
  const accessToken = auth.access_token

  const createAuth = useCallback((userData: AuthModel) => {
    dispatch({ type: 'login', payload: userData })
  }, [])

  const updateAuth = useCallback(
    <T extends AuthModel | UserModel>(userData: T) => {
      dispatch({ type: 'update', payload: { ...userData } })
    },
    [],
  )

  const removeAuth = useCallback((id: string) => {
    dispatch({ type: 'logout', payload: { id: id } })
  }, [])

  const renewToken = useCallback((userData: AuthModel) => {
    dispatch({ type: 'renew', payload: { ...userData } })
  }, [])

  useEffect(() => {
    const statusStr = localStorage.getItem('auth_status')
    let status = { logged_in: false, auth_timestamp: 0 }
    if (statusStr) {
      status = {
        ...(JSON.parse(statusStr) as {
          logged_in: boolean
          auth_timestamp: number
        }),
      }
    }

    if (status.logged_in) {
      if (!accessToken) {
        renewAuth()
          .then((res) => {
            if (!res.ok) {
              throw new APIError(res.data)
            }
            const user = res.data
            renewToken(user)
          })
          .catch((err) => {
            handleServiceError(err)
          })
      }
    }
  }, [accessToken, renewToken])

  const value = useMemo(
    () => ({
      auth,
      createAuth,
      updateAuth,
      removeAuth,
      renewToken,
    }),
    [auth, createAuth, renewToken, updateAuth, removeAuth],
  )
  return <AuthContext value={value}>{children}</AuthContext>
}

export interface AuthContextType {
  auth: AuthModel | undefined
  createAuth: (userData: AuthModel) => void
  updateAuth: <T extends AuthModel | UserModel>(userData: T) => void
  removeAuth: (id: string) => void
  renewToken: (userData: AuthModel) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = use(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
