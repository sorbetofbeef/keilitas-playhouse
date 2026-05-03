import { createContext, use } from 'react'
import type { ToastContentType, ToastLevel, ToastModel } from './Toast.types'

const initialContext = {
  addToast: (_level: ToastLevel, _message: string) => 0,
  removeToast: (_id: number) => {},
  toasts: [] as Array<ToastModel>,
}

export const ToastContext = createContext(initialContext)

export const useToast = () => {
  const context = use(ToastContext)
  return context
}
