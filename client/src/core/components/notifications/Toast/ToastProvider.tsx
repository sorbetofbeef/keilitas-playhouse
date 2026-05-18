import { useCallback, useEffect, useRef, useState } from "react"
import { ToastContext } from "./ToastContext"
import type { ReactNode } from "react"
import type { ToastLevel, ToastModel } from "./Toast.types"
import type { AuthModel } from "@/models/auth"
import type { QueryClient } from "@tanstack/react-query"
import { useEventsStream } from "@/hooks/ws/useEventsStream"

export const ToastProvider = ({
  children,
  ctx,
  defaultDuration,
}: {
  children: ReactNode
  ctx: { auth: AuthModel | undefined; queryClient: QueryClient }
  defaultDuration: number
}) => {
  const [toasts, setToasts] = useState<Array<ToastModel>>([])
  const { auth, queryClient } = ctx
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

  const { error } = useEventsStream({
    userID: userID,
    addToast,
    ctx: queryClient,
  })

  useEffect(() => {
    console.log("From toast provider", auth)
  }, [auth])

  useEffect(() => {
    if (error) {
      addToast("error", error)
    }
  }, [error, addToast])

  const contextValue = {
    addToast,
    removeToast,
    toasts,
  }

  return <ToastContext value={contextValue}>{children}</ToastContext>
}
