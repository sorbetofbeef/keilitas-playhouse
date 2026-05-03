import { Link } from "@tanstack/react-router"
import type { TextProps } from "./Text.types"

export const Text = ({
  className,
  children,
  to,
  decoration = [],
  isLink = false,
  varient = "outline",
  size = "md",
  align = "center",
}: Partial<TextProps>) => {
  const alignment = {
    start: "text-start",
    center: "text-center",
    end: "text-end",
    evenly: "text-center",
    between: "text-center",
    stretch: "text-center",
  }[align]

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

  const tColor = {
    transparent: "text-fg decoration-none",
    outline: "text-fg decoration-fg",
    primary: "text-fg decoration-primary",
    secondary: "text-fg decoration-secondary",
    error: "text-error-dark decoration-error",
    success: "text-success-fg decoration-success",
    overlay: "text-fg-light decoration-fg-light",
  }[varient]

  const textDecoration = {
    it: "italic",
    ul: "underline",
    ol: "overline",
    st: "strikethrough",
    bl: "font-black",
    eb: "font-extrabold",
    bd: "font-bold",
    sb: "semibold",
  }

  const dClass = []

  for (const decor of decoration) {
    dClass.push(textDecoration[decor])
  }

  const decorationClasses = dClass.length > 1 ? dClass.join(" ") : dClass[0]

  if (isLink) {
    return (
      <Link to={to ?? ""}>
        <p
          className={`p-1 inline-flex transition-transform ease-spring duration-500 hover:scale-110 hover:text-primary ${tColor} ${tSize} ${alignment} ${decorationClasses} ${className}`}
        >
          {children}
        </p>
      </Link>
    )
  } else {
    return (
      <p
        className={`p-1 inline-flex  ${tColor} ${tSize} ${alignment} ${decorationClasses} ${className} text-shadow-none`}
      >
        {children}
      </p>
    )
  }
}
