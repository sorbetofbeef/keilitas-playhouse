import { Link } from "@tanstack/react-router"
import { setProps } from "../../lib/theme/theme"
import type { TextProps } from "./Text.types"

export const Text = ({
  className,
  children,
  to,
  decorations = [],
  isLink = false,
  varient = "outline",
  size = "md",
  align = "center",
}: Partial<TextProps>) => {
  const tSize = {
    "3xl": "text-4xl",
    "2xl": "text-3xl",
    xl: "text-2xl",
    lg: "text-xl",
    md: "text-lg",
    sm: "text-base",
    xs: "text-sm",
    "2xs": "text-xs",
  }[size]

  const { cx } = setProps({
    textAlign: align,
    fg: varient,
    decorations,
    className,
  })

  if (isLink) {
    return (
      <Link to={to ?? ""}>
        <p
          className={`p-1 inline-flex transition-transform ease-spring duration-500 hover:scale-110 hover:text-brand ${cx} ${tSize}`}
        >
          {children}
        </p>
      </Link>
    )
  } else {
    return (
      <p className={`p-1 inline-flex ${tSize} ${cx} text-shadow-none`}>
        {children}
      </p>
    )
  }
}
