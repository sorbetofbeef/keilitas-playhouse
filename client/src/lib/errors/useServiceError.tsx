import { useCallback } from "react"
import { useToast } from "@/core/components/notifications/Toast/ToastContext"
import { handleServiceError } from "./errors"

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
