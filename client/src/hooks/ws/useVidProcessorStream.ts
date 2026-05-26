import { useEffect, useRef, useState } from "react"
import type { ClientWsMessage, ServerWsMessage } from "@/types/contracts"
import type { QueryClient } from "@tanstack/react-query"
import {
  BackendEndpoints,
  ServerEvents,
  isValidUserEvent,
  isValidWsMessage,
} from "@/types/contracts"

interface useVidProcessorStreamProps {
  userID?: string
  queryClient: QueryClient
}

export const useVidProcessorStream = ({
  userID,
  queryClient,
}: useVidProcessorStreamProps) => {
  const [processorStatus, setProcessorStatus] = useState<ServerEvents | null>(
    null,
  )
  const [error, setError] = useState<string | null>(null)
  const wsRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    if (!userID) return
    let retries = 0
    let shouldReconnect = true
    let ws: WebSocket

    function connect() {
      ws = new WebSocket(
        `ws://localhost:8081/ws/v1${BackendEndpoints.WS_PROCESS_VIDEO}?userID=${userID}&type=video-processor`,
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
        if (isValidUserEvent(message.type)) {
          setProcessorStatus(message.type)
          if (
            message.type === ServerEvents.VideoEventUpdated
            || message.type === ServerEvents.VideoEventCreated
          ) {
            console.log("ImageEventUpdated: ", message.type)
            queryClient.invalidateQueries({
              queryKey: ["public", "private", "videos"],
            })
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
  }, [userID])

  const sendMessage = (message: ClientWsMessage) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message))
    } else {
      setError("WebSocket is not connected")
    }
  }

  const resetProcessorStatus = () => {
    setProcessorStatus(null)
  }

  return {
    error,
    processorStatus,
    resetProcessorStatus,
    sendMessage,
    setProcessorStatus,
  }
}
