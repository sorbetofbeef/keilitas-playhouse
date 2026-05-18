import { useEffect, useEffectEvent, useRef, useState } from "react"
import type { QueryClient } from "@tanstack/react-query"
import type { ToastLevel } from "@/core/components/notifications/Toast/Toast.types"
import type { ServerWsMessage } from "@/types/contracts"
import {
  BackendEndpoints,
  ServerEvents,
  isValidUserEvent,
  isValidWsMessage,
} from "@/types/contracts"

interface useEventsStreamProps {
  userID?: string
  addToast: (level: ToastLevel, message: string) => number
  ctx: QueryClient
}

export const useEventsStream = ({
  userID,
  addToast,
  ctx,
}: useEventsStreamProps) => {
  const [eventStatus, setEventStatus] = useState<ServerEvents | null>(null)
  const [error, setError] = useState<string | null>(null)
  const wsRef = useRef<WebSocket | null>(null)

  const onToast = useEffectEvent((level: ToastLevel, message: string) => {
    addToast(level, message)
  })

  useEffect(() => {
    if (!userID) return
    let retries = 0
    let shouldReconnect = true
    let ws: WebSocket

    function connect() {
      ws = new WebSocket(
        `ws://localhost:8081/ws/v1${BackendEndpoints.WS_EVENTS}?userID=${userID}&type=events`,
      )

      ws.onopen = () => {}

      ws.onmessage = (event) => {
        const message = JSON.parse(event.data) as ServerWsMessage | undefined

        if (!message || !isValidWsMessage(message)) {
          setError(
            `Unknown message type "${message}", allowed types are: ${Object.values(ServerEvents).join(", ")}`,
          )
          return
        }
        const level = message.data.level as ToastLevel
        console.log("Message Type: ", message.type)

        onToast(level, message.data.message)
        if (isValidUserEvent(message.type)) {
          setEventStatus(message.type)
          if (
            message.type === ServerEvents.ImageEventUpdated
            || message.type === ServerEvents.ImageEventCreated
          ) {
            console.log("ImageEventUpdated: ", message.type)
            ctx
              .invalidateQueries({ queryKey: ["public", "private", "images"] })
              .then()
              .catch((err) => console.error(err))
          }
          if (message.type === ServerEvents.UserEventUpdated) {
            ctx
              .invalidateQueries({ queryKey: ["public", "private", "users"] })
              .then()
              .catch((err) => console.error(err))
          }
        } else {
          setError(
            `Unknown message type "${message.type}", allowed types are: ${Object.values(ServerEvents).join(", ")}`,
          )
        }
      }

      ws.onclose = (event) => {
        if (event.code === 1008 || event.code === 1003) {
          alert("Connection expired or doesn't exist...")
          return
        }
        console.log("WebSocket closed")
        if (shouldReconnect && retries < 5) {
          retries += 1
          setTimeout(connect, 500 * retries) // simple back-off
        }
      }

      ws.onerror = (event) => {
        setError("WebSocket error occurred")
        console.error("WebSocket error:", event)
      }
      wsRef.current = ws
    }

    connect()

    return () => {
      console.log("Closing WebSocket")
      if (ws.readyState === WebSocket.OPEN) {
        ws.close()
        shouldReconnect = false
      }
    }
  }, [ctx, userID])

  const resetEventStatus = () => {
    setEventStatus(null)
  }

  return {
    error,
    eventStatus,
    resetEventStatus,
    setEventStatus,
  }
}
