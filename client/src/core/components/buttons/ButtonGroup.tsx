import type { BaseContainerProps } from "../../types"
import { setProps } from "@/core/lib/theme/theme"

export const ButtonGroup = ({
  children,
  flow = "row",
  align = "center",
  justify = "center",
  className = "",
  styles = {},
}: Partial<
  Pick<
    BaseContainerProps,
    "styles" | "align" | "justify" | "flow" | "children" | "className"
  >
>) => {
  const { sx, cx } = setProps({
    flow,
    align,
    styles,
    justify,
    className,
    spacing: { gapX: 2, gapY: 0 },
  })
  return (
    <div
      style={{ ...sx }}
      className={`flex flex-1 min-w-max ${cx}`}
    >
      {children}
    </div>
  )
}
