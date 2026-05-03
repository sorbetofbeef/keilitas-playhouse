import { useCallback, useEffect, useRef, useState } from 'react'
import { ToastContext } from './ToastContext'
import type { QueryClient } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import type { AuthModel } from '@/models/auth'
import type { ToastLevel, ToastModel } from './Toast.types'
import { useEventsStream } from '@/hooks/ws/useEventsStream'

export const ToastProvider = ({
  children,
  ctx,
  defaultDuration,
}: {
  ctx: { auth: AuthModel | undefined; queryClient: QueryClient }
  children: ReactNode
  defaultDuration: number
}) => {
  const [toasts, setToasts] = useState<Array<ToastModel>>([])
  const { auth } = ctx
  const toastIDRef = useRef(Date.now())
  const userID = auth?.user_id ?? undefined

  const addToast = useCallback(
    (level: ToastLevel, message: string) => {
      const id = Date.now()
      toastIDRef.current = id

      const newToast = {
        id,
        level,
        message,
        duration: defaultDuration,
        createdAt: Date.now(),
      }

      setToasts((prev) => [newToast, ...prev])
      return id
    },
    [defaultDuration],
  )

  const removeToast = useCallback((id: number) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id))
  }, [])

  const { queryClient: qc } = ctx

  const { error } = useEventsStream({ userID: userID, addToast, ctx: qc })

  useEffect(() => {
    if (error) {
      addToast('error', error)
    }
  }, [error, addToast])

  const contextValue = {
    addToast,
    removeToast,
    toasts,
  }

  return <ToastContext value={contextValue}>{children}</ToastContext>
}
