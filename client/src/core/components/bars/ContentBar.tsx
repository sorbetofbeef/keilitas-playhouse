import { motion, useMotionValueEvent, useScroll } from "motion/react"
import { useState } from "react"
import useMediaQuery from "@/core/hooks/useMediaQuery"
import type { Align, TextSizes } from "../../types"
import { Heading } from "../typography/Heading"

const justify = {
  start: "sm:justify-start sm:items-center",
  stretch: "sm:justify-start sm:items-stretch",
  evenly: "sm:justify-evenly sm:items-center",
  between: "sm:justify-between sm:items-center",
  center: "sm:justify-center sm:items-stretch",
  end: "sm:justify-end sm:items-center",
}

export const ContentBar = (props: {
  title: string
  align: Align
  size: TextSizes
}) => {
  const { align = "start", size = "lg", title } = props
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

  return (
    <motion.div
      animate={{
        y: hidden ? 0 : 32,
      }}
      className={`flex flex-row sticky z-1500 top-0 w-full px-2 pr-20 border-y-2 border-y-primary/50 bg-linear-to-l from-90% from-surface to-primary ${justify[props.align]}`}
    >
      <Heading
        tag='h2'
        size={size}
        align={align}
        decoration={["it", "bd"]}
      >
        {title}
      </Heading>
    </motion.div>
  )
}
