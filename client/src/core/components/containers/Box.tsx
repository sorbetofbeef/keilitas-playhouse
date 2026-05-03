import { motion } from "motion/react"
import type { BaseContainerProps } from "../../types"

export const Box = ({
  children,
  flow = "row",
  position = { static: {} },
  className = "",
  align = "center",
  justify = "center",
  spacing = 4,
}: Partial<BaseContainerProps>) => {
  const boxFlow = {
    col: "sm:flex-col",
    row: "sm:flex-row sm:flex-wrap",
  }[flow]

  let boxPosition = {}
  const positions = Object.entries(position)
  for (const [k, v] of positions) {
    switch (k) {
      case "static":
        boxPosition = {}
        break

      case "fixed":
        boxPosition = {
          position: "fixed",
          top: v?.top,
          bottom: v?.bottom,
          left: v?.left,
          right: v?.right,
        }
        break

      case "absolute":
        boxPosition = {
          position: "absolute",
          top: v?.top,
          bottom: v?.bottom,
          left: v?.left,
          right: v?.right,
        }
        break

      case "sticky":
        boxPosition = {
          position: "sticky",
          top: v?.top,
          bottom: v?.bottom,
          left: v?.left,
          right: v?.right,
        }
        break

      case "relative":
        boxPosition = {
          position: "relative",
          top: v?.top,
          bottom: v?.bottom,
          left: v?.left,
          right: v?.right,
        }
        break

      default:
        boxPosition = {}
        break
    }
  }

  const gapX = {
    10: "sm:gap-x-15",
    8: "sm:gap-x-12",
    6: "sm:gap-x-9",
    4: "sm:gap-x-6",
    2: "sm:gap-x-3",
    0: "sm:gap-x-1",
  }[spacing]

  const gapY = {
    10: "sm:gap-y-5",
    8: "sm:gap-y-4",
    6: "sm:gap-y-3",
    4: "sm:gap-y-2",
    2: "sm:gap-y-1",
    0: "sm:gap-y-0.5",
  }[spacing]

  const alignment = {
    start: "sm:items-start",
    stretch: "sm:items-stretch",
    center: "sm:items-center",
    end: "sm:items-end",
  }[align]

  const justification = {
    start: "sm:justify-start",
    center: "sm:justify-center",
    evenly: "sm:justify-evenly",
    between: "sm:justify-between",
    end: "sm:justify-end",
  }[justify]

  return (
    <motion.div
      layout
      style={{ ...boxPosition }}
      className={`w-full flex flex-col flex-12 justify-start items-center ${gapX} ${gapY} ${justification} ${alignment} ${boxFlow} ${className}`}
    >
      {children}
    </motion.div>
  )
}
