import type { BaseContainerProps } from "../../types"

export const Container = ({
  children,
  className = "",
  flow = "row",
  sx = {},
  align = "start",
  justify = "center",
  spacing = 4,
}: Partial<BaseContainerProps>) => {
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

  const containerFlow = {
    row: "sm:flex-row sm:flex-wrap",
    col: "sm:flex-col sm:flex-nowrap",
  }[flow]

  const gapY = {
    10: "gap-y-12",
    8: "gap-y-10",
    6: "gap-y-8",
    4: "gap-y-6",
    2: "gap-y-4",
    0: "gap-y-2",
  }[spacing]

  return (
    <div
      style={{ ...sx }}
      className={`px-4 sm:px-10 max-w-9xl flex flex-row flex-1 justify-evenly items-stretch mx-auto ${gapY} ${containerFlow} ${alignment} ${justification} ${className}`}
    >
      {children}
    </div>
  )
}
