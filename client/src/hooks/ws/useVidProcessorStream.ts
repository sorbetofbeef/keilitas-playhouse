import { useEffect, useRef, useState } from "react"
import type { ClientWsMessage, ServerEvents } from "@/types/contracts"
import { BackendEndpoints } from "@/types/contracts"

interface useVidProcessorStreamProps {
  userID?: string
}

export const useVidProcessorStream = ({
  userID,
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

      ws.onmessage = () => {}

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
