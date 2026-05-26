import { motion } from "motion/react"
import type { ReactNode, RefObject } from "react"

export const Label = (props: {
  children: ReactNode
  id: string
  ref: RefObject<HTMLLabelElement | null>
}) => {
  const { ref, id, children } = props
  return (
    <motion.label
      layout
      ref={ref}
      htmlFor={id}
      className='absolute decoration-[5px] underline-offset-1 underline decoration-primary hover:cursor-text rounded-xl top-2 left-2 text-fg/80 transition-transform'
    >
      {children}
    </motion.label>
  )
}
