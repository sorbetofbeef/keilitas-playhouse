import type { ToastLevel } from "@/core/components/notifications/Toast/Toast.types"
import type { APIError } from "./server-errors"

const handleServiceError = (
  err: unknown,
  addToast?: (level: ToastLevel, message: string) => number,
) => {
  if ("status" in (err as APIError)) {
    const e = err as APIError
    console.error(e)
    if (addToast) {
      addToast("error", `ERROR ${e.status}: ${e.message}`)
    }
  } else {
    console.error(err)
  }
}

export { handleServiceError }
