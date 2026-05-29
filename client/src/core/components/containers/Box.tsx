import type { BaseContainerProps } from "../../types"
import { setProps } from "@/core/lib/theme/theme"

export const Box = ({
  children,
  flow = "row",
  position = "static",
  placement = {},
  className = "",
  align = "center",
  justify = "center",
  spacing = { gapY: 4, gapX: 4 },
}: Partial<BaseContainerProps>) => {
  const { cx, sx } = setProps({
    flow,
    position,
    placement,
    align,
    justify,
    spacing,
    className,
  })
  return (
    <div
      style={{ ...sx }}
      className={`w-full flex flex-col flex-12 justify-start items-center ${cx}`}
    >
      {children}
    </div>
  )
}
