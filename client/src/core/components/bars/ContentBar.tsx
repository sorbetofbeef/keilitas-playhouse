import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { useState } from "react"
import { Heading } from "../typography/Heading"
import type { Align, Justify, TextSizes } from "../../types"
import useMediaQuery from "@/core/hooks/useMediaQuery"
import { setProps } from "@/core/lib/theme/theme"

export const ContentBar = (props: {
  title: string
  align: Align
  justify: Justify
  size: TextSizes
}) => {
  const { align = "start", justify = "center", size = "lg", title } = props
  const { scrollY } = useScroll()
  const isMobile = useMediaQuery("(max-width: 768px)")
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

  const { cx } = setProps({ justify, align })

  return (
    <motion.div
      animate={{
        y: hidden ? 0 : 32,
      }}
      className={`flex flex-row sticky z-1500 top-0 w-full px-2 pr-20 border-y-2 border-y-border-brand/50 bg-linear-to-l from-90% from-from-primary to-to-brand ${cx}`}
    >
      <Heading
        tag='h2'
        size={size}
        align={align}
        decorations={["it", "bd"]}
      >
        {title}
      </Heading>
    </motion.div>
  )
}
