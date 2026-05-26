import type { PaperProps } from "./Paper.types.ts"
import { setProps } from "@/core/lib/theme/theme"

export const Paper = ({
  children,
  size = "fit",
  varient = "primary",
}: Partial<PaperProps>) => {
  const paperSize = {
    xl: "min-h-4xl sm:w-7xl",
    lg: "min-h-2xl sm:w-4xl",
    md: "min-h-xl sm:w-2xl",
    sm: "min-h-md sm:w-lg",
    xs: "min-h-xs sm:w-sm",
    fit: "h-40 sm:size-max",
    full: "h-40 sm:size-full",
  }[size]

  const { sx, cx } = setProps({
    bg: varient,
    border: "border",
    shadow: varient,
    shape: "rounded",
    spacing: { pX: 4, pY: 4 },
    align: "center",
    justify: "center",
    flow: "col",
  })

  return (
    <div
      style={{ ...sx }}
      className={`flex flex-1 sm:flex-initial w-full bg-linear-100 ${paperSize} ${cx}`}
    >
      {children}
    </div>
  )
}
