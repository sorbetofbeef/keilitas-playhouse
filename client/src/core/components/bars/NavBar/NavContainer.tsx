import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { useState } from "react"
import { useNavContext } from "./NavBarWrapper"
import type { ReactNode } from "react"

export const NavContainer = (props: { children: ReactNode }) => {
  const { isMobile } = useNavContext()!
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0
    if (!isMobile) {
      if (current > previous && current > 150) {
        setHidden(true)
      } else {
        setHidden(false)
      }
    }
  })

  return (
    <motion.header
      animate={{
        y: hidden ? -140 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className='fixed border-b-2 border-border-brand/40 bg-primary py-2 pr-5 max-h-10 flex flex-row min-w-screen z-100 justify-between items-stretch'
    >
      {props.children}
    </motion.header>
  )
}
