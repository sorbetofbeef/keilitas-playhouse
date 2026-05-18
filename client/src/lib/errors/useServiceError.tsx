import { useCallback } from 'react'
import { handleServiceError } from './errors'
import { useToast } from '@/core/components/notifications/Toast/ToastContext'

function useServiceError() {
  const { addToast } = useToast()

  const serviceErrorCallback = useCallback(
    (err: unknown) => {
      handleServiceError(err, addToast)
    },
    [addToast],
  )

  return {
    handleServiceError: serviceErrorCallback,
  }
}

export { useServiceError }
