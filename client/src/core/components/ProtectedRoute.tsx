import { Navigate } from '@tanstack/react-router'
import { useAuth } from '../context/AuthContext'
import type { ReactNode } from 'react'

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { auth } = useAuth()
  const isAuthenticated = !!auth.user_id

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }
  return <>{children}</>
}
