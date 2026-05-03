import { AnimatePresence } from "motion/react"
import { Toast } from "./Toast"
import type { ToastModel } from "./Toast.types"

export const ToastContainer = (props: {
  toasts: Array<ToastModel>
  removeToasts: (id: number) => void
}) => {
  const { toasts, removeToasts } = props

  return (
    <div className='pointer-events-none z-2000 fixed top-0 -right-100 size-300 overflow-hidden'>
      <AnimatePresence>
        {toasts.length > 0
          ? toasts.map((toast) => (
              <Toast
                key={toast.id}
                id={toast.id}
                level={toast.level}
                message={toast.message}
                duration={toast.duration}
                onClose={removeToasts}
              />
            ))
          : null}
      </AnimatePresence>
    </div>
  )
}
