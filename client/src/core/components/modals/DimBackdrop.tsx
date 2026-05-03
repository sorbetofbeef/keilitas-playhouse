import { motion } from "motion/react"
import type { SyntheticEvent } from "react"

interface OverlayProps {
  onClick: (e: SyntheticEvent<Element, Event>) => void
}

export const DimBackground = ({ onClick }: OverlayProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.6 }}
      exit={{ opacity: 0 }}
      onClick={(e: SyntheticEvent<Element, Event>) => onClick(e)}
      className='fixed top-0 bg-neutral-dark inset-x-0 w-full h-full z-2000'
    />
  )
}
