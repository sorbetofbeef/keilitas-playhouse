import { motion } from "motion/react"
import type { ReactNode } from "react"

export const NavSidePanel = (props: { children: ReactNode }) => {
  const { children } = props
  return (
    <motion.aside
      initial={{
        opacity: 0,
        x: 300,
      }}
      animate={{
        opacity: 1,
        x: 200,
      }}
      exit={{
        opacity: 0,
        x: 300,
      }}
      className={`flex flex-col z-2500 items-baseline fixed top-0 right-0 min-w-3/4 border-border-brand border-l-2 min-h-screen bg-primary`}
    >
      {children}
    </motion.aside>
  )
}
