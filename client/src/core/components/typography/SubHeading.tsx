import type { HeadingProps } from "./Heading.types"

export const SubHeading = ({
  children,
  align = "center",
  size = "md",
  varient = "primary",
  decoration = ["it"],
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

  const alignment = {
    start: "text-start",
    center: "text-center",
    end: "text-end",
    stretch: "text-center",
  }[align]

  const colorScheme = {
    transparent: "text-fg decoration-primary",
    outline: "text-fg decoration-neutral-dark",
    primary: "text-fg decoration-primary",
    secondary: "text-fg decoration-secondary",
    error: "text-error-fg decoration-error",
    success: "text-success-fg decoration-success",
    overlay: "text-fg-light decoration-neutral",
  }[varient]

  const textDecoration = {
    it: "italic",
    ul: "underline",
    ol: "overline",
    st: "strikethrough",
    bl: "",
    eb: "",
    bd: "",
    sb: "",
  }

  const dClass = []

  for (const decor of decoration) {
    dClass.push(textDecoration[decor])
  }

  const decorationClasses = dClass.length > 1 ? dClass.join(" ") : dClass[0]

  return (
    <p
      className={`font-semibold ${decorationClasses} ${colorScheme} ${headingSize} ${alignment} ${className ?? ""}`}
    >
      {children}
    </p>
  )
}
