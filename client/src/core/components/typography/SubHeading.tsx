import type { HeadingProps } from "./Heading.types"
import { setProps } from "@/core/lib/theme/theme"

export const SubHeading = ({
  children,
  align = "center",
  size = "md",
  varient = "primary",
  decorations = ["it"],
  className,
}: Partial<HeadingProps>) => {
  const headingSize = {
    "3xl": "text-5xl",
    "2xl": "text-4xl",
    xl: "text-3xl",
    lg: "text-2xl",
    md: "text-xl",
    sm: "text-lg",
    xs: "text-base",
    "2xs": "text-sm",
  }[size]

  const { cx } = setProps({
    textAlign: align,
    fg: varient,
    decorations,
    className,
  })

  return <p className={`font-semibold ${headingSize} ${cx}`}>{children}</p>
}
