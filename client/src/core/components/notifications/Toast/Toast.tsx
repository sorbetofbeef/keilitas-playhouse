import { CircleAlert, CircleCheck, CircleX } from 'lucide-react'
import { motion } from 'motion/react'
import { useLayoutEffect, useRef } from 'react'
import { Box } from '../../containers/Box'
import { Text } from '../../typography/Text'
import type { BaseVarients, GhostVarient } from '../../../types'
import type { ToastProps } from './Toast.types'

export const Toast = (props: ToastProps) => {
  const timerRef = useRef<number | null>(null)
  const { id, level, message, duration, onClose } = props

  const colors = {
    success:
      'text-success-fg from-surface-from to-on-success shadow-success-dark/50 border-success/50',
    error:
      'text-error-fg from-surface-from to-on-error shadow-error-dark/50 border-error/50',
    info: 'text-surface-text from-surface-from to-surface-to shadow-shadow/50 border-surface-text/50',
  }[level]

  const textColor = {
    success: 'success',
    error: 'error',
    info: 'primary',
  }[level]

  const iconColor = {
    success: 'stroke-surface-text',
    error: 'stroke-surface-text',
    info: 'stroke-surface-text',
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
          decoration={['bd']}
        >
          {message}
        </Text>
      </Box>
    </motion.div>
  )
}
