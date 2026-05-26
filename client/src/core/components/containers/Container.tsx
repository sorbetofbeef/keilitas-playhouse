import type { BaseContainerProps } from "../../types"
import { setProps } from "@/core/lib/theme/theme"

export const Container = ({
  children,
  className = "",
  flow = "row",
  styles = {},
  align = "start",
  justify = "center",
  spacing = { gapY: 4 },
}: Partial<BaseContainerProps>) => {
  const { sx, cx } = setProps({
    flow,
    styles,
    align,
    justify,
    spacing,
    className,
  })

  return (
    <div
      style={{ ...sx }}
      className={`px-4 sm:px-10 max-w-9xl flex flex-row flex-1 justify-evenly items-stretch mx-auto ${cx}`}
    >
      {children}
    </div>
  )
}
