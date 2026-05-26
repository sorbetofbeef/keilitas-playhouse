import { CircleAlert, CircleCheck, CircleX } from "lucide-react"
import { motion } from "motion/react"
import { useLayoutEffect, useRef } from "react"
import { Box } from "../../containers/Box"
import { Text } from "../../typography/Text"
import type { BaseVarients, GhostVarient } from "../../../types"
import type { ToastProps } from "./Toast.types"

export const Toast = (props: ToastProps) => {
  const timerRef = useRef<number | null>(null)
  const { id, level, message, duration, onClose } = props

  const colors = {
    success:
      "text-fg-success from-from-success to-to-success shadow-shadow-success/50 border-border-success/50",
    error:
      "text-fg-error from-from=error to-to-error shadow-shadow-error/50 border-border-error/50",
    info: "text-fg-info from-from-info to-to-info shadow-shadow-info/50 border-border-info/50",
  }[level]

  const textColor = {
    success: "success",
    error: "error",
    info: "primary",
  }[level]

  const iconColor = {
    success: "stroke-success",
    error: "stroke-error",
    info: "stroke-info",
  }[level]

  const LevelIcon = {
    error: CircleX,
    success: CircleCheck,
    info: CircleAlert,
  }[level]

  const remainingTimeRef = useRef<number>(5000)
  const animationRef = useRef<number>(0)
  const mountRef = useRef(false)

  useLayoutEffect(() => {
    if (duration === 0) return
    mountRef.current = true

    const handleClose = () => {
      setTimeout(() => {
        onClose(id)
      }, 300)
    }

    const updateRemainingTime = (d: number, timestamp: number) => {
      if (!timerRef.current) {
        timerRef.current = timestamp
      }
      const elapsed = timestamp - timerRef.current

      remainingTimeRef.current = d - elapsed

      if (remainingTimeRef.current <= 0) {
        handleClose()
      } else {
        animationRef.current = requestAnimationFrame((t) =>
          updateRemainingTime(d, t),
        )
      }
    }

    animationRef.current = requestAnimationFrame((timestamp) =>
      updateRemainingTime(duration, timestamp),
    )

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
        mountRef.current = false
      }
    }
  }, [duration, id, onClose])

  return (
    <motion.div
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 50, opacity: 0 }}
      className={`relative top-10 right-0 rounded-2xl border-2 w-max bg-linear-to-r ${colors}`}
    >
      <Box flow='row'>
        <LevelIcon
          size={32}
          className={`${iconColor}`}
        />
        <Text
          size='xl'
          varient={textColor as BaseVarients | GhostVarient}
          decorations={["bd"]}
        >
          {message}
        </Text>
      </Box>
    </motion.div>
  )
}
