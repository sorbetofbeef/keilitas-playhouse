export type ToastLevel = 'success' | 'error' | 'info'

export interface ToastModel {
  id: number
  level: ToastLevel
  message: string
  duration: number
}
interface ToastContentType {
  addToast: (level: ToastLevel, message: string) => number
  removeToast: (id: number) => void
  toasts: Array<ToastModel>
}

export type { ToastContentType }

export interface ToastProps {
  id: number
  level: ToastLevel
  message: string
  duration: number
  onClose: (id: number) => void
}
